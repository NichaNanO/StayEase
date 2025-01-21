import { useState, useEffect } from 'react';
import { Table, Input, Button, Card, Tabs, DatePicker, message , Col , Row} from 'antd';
import moment from 'moment';

import { GetRooms, GetUsageLog, UpdateUsageLog, CreateUsage, GetFees } from "../../../services/https";

import { UsageLog as UsageLogInterface } from "../../../interfaces/IUsageLog.ts";
import { Fee as FeeInterface } from "../../../interfaces/IFee.ts";
import { RoomInterface } from "../../../interfaces/Room.ts";

const { TabPane } = Tabs;


const UsageTable = () => {
  type RoomData = {
    key: number;
    roomNumber: number;
    RoomName: string;
    previousElectricityUnits: number;
    currentElectricityUnits: number;
    electricityUnitsUsed: number;
    previousWaterUnits: number;
    currentWaterUnits: number;
    waterUnitsUsed: number;
  };

  const [roomsData, setRoomsData] = useState<RoomData[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState<string | null>(null);
  const [selectedYear, setSelectedYear] = useState<string | null>(null);
  const [selectedDate, setSelectedDate] = useState<moment.Moment | null>(null);
  const [fees, setFees] = useState<FeeInterface[]>([]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const roomsResponse: { data: RoomInterface[] } = await GetRooms();
      const usageLogResponse: { data: UsageLogInterface[] } = await GetUsageLog();
    //  const usageResponse: { data: UsageInterface[] } = await GetUsages();
      const feesResponse: { data: FeeInterface[] } = await GetFees();

      const rooms = roomsResponse?.data || [];
      const usageLogs = usageLogResponse?.data || [];
      const fees = feesResponse?.data || [];

      console.log(usageLogs);
      console.log(rooms)

      setFees(fees);

      const formattedRoomsData = rooms.map((room, index) => {
        const roomUsageLog = usageLogs.find((log) => log.RoomID === room.ID);

        return {
          key: index,
          roomNumber: room.ID ?? 0, 
          RoomName: room.RoomName ?? "", 
          previousElectricityUnits: roomUsageLog?.ElectricityUnit || 0,
          currentElectricityUnits: 0,
          electricityUnitsUsed: 0,
          previousWaterUnits: roomUsageLog?.WaterUnit || 0,
          currentWaterUnits: 0,
          waterUnitsUsed: 0,
        };
      });

      setRoomsData(formattedRoomsData);
    } catch (error) {
      console.error('Error fetching data:', error);
      message.error('ไม่สามารถดึงข้อมูลได้');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedMonth && selectedYear) {
      fetchData();
    }
  }, [selectedMonth, selectedYear]);

  const calculateTotalCost = (waterUnitsUsed: number, electricityUnitsUsed: number, fees: FeeInterface[]) => {
    if (!fees || fees.length === 0) {
      console.error('Fee data is not available.');
      return 0;
    }

    const waterRate = fees.find((fee) => fee.FeeType === 'Water')?.FeeRate || 0;
    const electricityRate = fees.find((fee) => fee.FeeType === 'Electricity')?.FeeRate || 0;

    const waterCost = waterUnitsUsed * waterRate;
    const electricityCost = electricityUnitsUsed * electricityRate;

    return waterCost + electricityCost;
  };

  const handleInputChange = (value: string | number, key: number, field: keyof RoomData) => {
    setRoomsData((prevRooms) =>
      prevRooms.map((room) => {
        if (room.key === key) {
          const updatedRoom = { ...room, [field]: Number(value) };
          if (field === 'currentElectricityUnits') {
            const electricityUnitsUsed = updatedRoom.currentElectricityUnits - updatedRoom.previousElectricityUnits;
            updatedRoom.electricityUnitsUsed = electricityUnitsUsed > 0 ? electricityUnitsUsed : 0;
          }
          if (field === 'currentWaterUnits') {
            const waterUnitsUsed = updatedRoom.currentWaterUnits - updatedRoom.previousWaterUnits;
            updatedRoom.waterUnitsUsed = waterUnitsUsed > 0 ? waterUnitsUsed : 0;
          }
          return updatedRoom;
        }
        return room;
      })
    );
  };

  const handleSave = async () => {
    if (!selectedMonth || !selectedYear || !selectedDate) {
      message.error('กรุณาเลือกเดือน, ปี และวันที่ที่จะบันทึกข้อมูล');
      return;
    }
  
    let hasChanges = false;
  
    try {
      let validationPassed = true;
  
      for (const room of roomsData) {
        // ตรวจสอบการป้อนค่าผิด
        if (
          (room.currentElectricityUnits > 0 && room.currentElectricityUnits < room.previousElectricityUnits) ||
          (room.currentWaterUnits > 0 && room.currentWaterUnits < room.previousWaterUnits)
        ) {
          validationPassed = false;
          message.error(`หน่วยไฟฟ้าหรือหน่วยน้ำของห้อง ${room.RoomName} ไม่ถูกต้อง`);
          continue;
        }
  
        // อัปเดตค่าการใช้จ่ายหากมีการเปลี่ยนแปลง
        if (room.waterUnitsUsed > 0 || room.electricityUnitsUsed > 0) {
          hasChanges = true;
          const totalCost = calculateTotalCost(room.waterUnitsUsed, room.electricityUnitsUsed, fees);
  
          const usagePayload = {
            RoomID: room.roomNumber,
            Month: Number(selectedMonth),
            Year: Number(selectedYear),
            WaterUsed: room.waterUnitsUsed,
            ElectricityUsed: room.electricityUnitsUsed,
            TotalCost: totalCost,
            FeeID: 0,
          };
  
          await CreateUsage(usagePayload);
        }
  
        // ตรวจสอบฟิลด์ที่เปลี่ยนแปลงเพื่อสร้าง payload
        const updatePayload: Omit<UsageLogInterface, "RoomID" | "ID"> = {
          DateRecord: selectedDate?.toDate() || new Date(),
          ElectricityUnit: room.previousElectricityUnits, // กำหนดค่าเริ่มต้น
          WaterUnit: room.previousWaterUnits, // กำหนดค่าเริ่มต้น
        };
  
        // เพิ่มเฉพาะฟิลด์ที่เปลี่ยนแปลง
        if (room.currentElectricityUnits !== room.previousElectricityUnits && room.currentElectricityUnits > 0) {
          updatePayload.ElectricityUnit = room.currentElectricityUnits;
        }
  
        if (room.currentWaterUnits !== room.previousWaterUnits && room.currentWaterUnits > 0) {
          updatePayload.WaterUnit = room.currentWaterUnits;
        }
  
        // เรียก UpdateUsageLog เฉพาะเมื่อ payload มีการเปลี่ยนแปลงจากค่าเริ่มต้น
        if (
          updatePayload.ElectricityUnit !== room.previousElectricityUnits ||
          updatePayload.WaterUnit !== room.previousWaterUnits
        ) {
          hasChanges = true;
          await UpdateUsageLog(room.roomNumber, updatePayload);
        }
      }
  
      if (!hasChanges) {
        message.warning('ไม่มีอะไรเปลี่ยนแปลง');
        return;
      }
  
      if (validationPassed) {
        message.success('บันทึกข้อมูลสำเร็จ');
        fetchData(); 
      }
    } catch (error) {
      console.error('Error saving usage data:', error);
      message.error('ไม่สามารถบันทึกข้อมูลได้');
    }
  };
  
  
  const electricityColumns = [
    {
      title: 'ห้อง',
      dataIndex: 'RoomName',
      key: 'RoomName',
    },
    {
      title: 'หน่วยก่อนหน้า (ไฟ)',
      dataIndex: 'previousElectricityUnits',
      key: 'previousElectricityUnits',
    },
    {
      title: 'หน่วยล่าสุด (ไฟ)',
      dataIndex: 'currentElectricityUnits',
      key: 'currentElectricityUnits',
      render: (_: any, record: any) => (
        <Input
          type="number"
          value={record.currentElectricityUnits}
          onChange={(e) => handleInputChange(e.target.value, record.key, 'currentElectricityUnits')}
        />
      ),
    },
    {
      title: 'หน่วยที่ใช้ (ไฟ)',
      dataIndex: 'electricityUnitsUsed',
      key: 'electricityUnitsUsed',
    },
  ];

  const waterColumns = [
    {
      title: 'ห้อง',
      dataIndex: 'RoomName',
      key: 'RoomName',
    },
    {
      title: 'หน่วยก่อนหน้า (น้ำ)',
      dataIndex: 'previousWaterUnits',
      key: 'previousWaterUnits',
    },
    {
      title: 'หน่วยล่าสุด (น้ำ)',
      dataIndex: 'currentWaterUnits',
      key: 'currentWaterUnits',
      render: (_: any, record: any) => (
        <Input
          type="number"
          value={record.currentWaterUnits}
          onChange={(e) => handleInputChange(e.target.value, record.key, 'currentWaterUnits')}
        />
      ),
    },
    {
      title: 'หน่วยที่ใช้ (น้ำ)',
      dataIndex: 'waterUnitsUsed',
      key: 'waterUnitsUsed',
    },
  ];

  return (
    <Card
          style={{
            borderRadius: "10px",
            width: "100%",
            height: "100%",
            boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
            padding: "20px",
          }}
        >
          <Card
            style={{
              border: "3px solid #8f969a",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
              borderRadius: "12px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "18px",
              margin: "20px",
              width: "100%",
              height: "20%",
            }}
          >
            <h2 style={{ margin: 0, fontWeight: "bold" }}>จดมิเตอร์</h2>
          </Card>
        <div style={{ marginBottom: '20px', display: 'flex', justifyContent: 'center', gap: '10px' }}>
        <DatePicker
            placeholder="เลือกเดือนและปี"
            onChange={(date) => {
            setSelectedMonth(date ? (date.month() + 1).toString() : null);
            setSelectedYear(date ? date.year().toString() : null);
          }}
            picker="month"
            format="MMMM YYYY"
            style={{ width: '350px' }}
          />
          <DatePicker
            placeholder="เลือกวันที่"
            onChange={(date) => setSelectedDate(date ? moment(date.toDate()) : null)}
            format="YYYY-MM-DD"
            style={{ width: '350px' }}
          />
        </div>

        <Tabs>
          <TabPane tab="💡 จดมิเตอร์ค่าไฟ" key="1" >
            <Table dataSource={roomsData} columns={electricityColumns} pagination={false} bordered loading={loading} />
          </TabPane>
          <TabPane tab="💧 จดมิเตอร์ค่าน้ำ" key="2">
            <Table dataSource={roomsData} columns={waterColumns} pagination={false} bordered loading={loading} />
          </TabPane>
        </Tabs>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
          <Button style={{ backgroundColor: ' #0aa53e', color: 'white', border: 'none' }} onClick={handleSave}>บันทึกข้อมูล</Button>
        </div>
      </Card>
  );
};

export default UsageTable;
