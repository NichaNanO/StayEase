import React, { useState, useEffect } from "react";
import {
  Card,
  Form,
  Input,
  InputNumber,
  Typography,
  Button,
  Select,
  Row,
  Col,
  Checkbox,
  DatePicker,
  message,
} from "antd";
import { GetRooms, CreateServiceCharge } from "../../services/https/index.tsx";
import { Room as RoomInterface } from "../../interfaces/IRoom.ts";

const { Title } = Typography;
const { Option } = Select;

const AdditionalExpenses: React.FC = () => {
  const [roomOptions, setRoomOptions] = useState<{ id: number; roomNumber: string }[]>([]);
  const [roomData, setRoomData] = useState<any>({
    month: "",
    roomNumber: "",
    serviceCount: 0,
    cleaningFee: 0,
    parkingFee: 0,
    commonAreaFee: 0,
    totalCost: 0,
    initialDeposit: false,
  });

  const fetchRoomList = async () => {
    try {
      const rooms = await GetRooms();
      if (rooms && rooms.data) {
        const options = rooms.data.map((room: RoomInterface) => ({
          id: room.ID,
          roomNumber: room.RoomName,
        }));
        setRoomOptions(options);
      }
    } catch (error) {
      console.error("Error fetching room list:", error);
    }
  };

  useEffect(() => {
    fetchRoomList();
  }, []);

  const handleInputChange = (field: string, value: any) => {
    const updatedData = {
      ...roomData,
      [field]: value,
    };

    if (field === "cleaningCount" || field === "cleaningFee") {
      updatedData.cleaningFee = (updatedData.cleaningCount || 0) * 500;
    }

    if (field === "commonAreaCount" || field === "commonAreaFee") {
      updatedData.commonAreaFee = (updatedData.commonAreaCount || 0) * 100;
    }

    updatedData.totalCost =
      (updatedData.cleaningFee || 0) +
      (updatedData.Addon || 0) +
      (updatedData.commonAreaFee || 0) * (updatedData.serviceCount || 1) +
      (updatedData.initialDeposit ? 10000 : 0);

    setRoomData(updatedData);
  };

  const handleSave = async () => {
    if (!roomData.month || !roomData.roomNumber) {
      message.error("ไม่สามารถบันทึกข้อมูลได้: โปรดเลือกเดือนและหมายเลขห้องพัก");
      return;
    }

    try {
      const month = new Date(roomData.month).getMonth() + 1;
      const year = new Date(roomData.month).getFullYear();

      const serviceChargePayload = [];

      if (roomData.cleaningCount > 0) {
        serviceChargePayload.push({
          RoomID: roomData.roomNumber,
          ServiceType: "ทำความสะอาด",
          Amount: roomData.cleaningFee,
          Month: month,
          Year: year,
        });
      }

      if (roomData.commonAreaCount > 0) {
        serviceChargePayload.push({
          RoomID: roomData.roomNumber,
          ServiceType: "ส่วนกลาง",
          Amount: roomData.commonAreaFee,
          Month: month,
          Year: year,
        });
      }

      if (roomData.additionalItems?.includes("อื่นๆ") && roomData.Addon > 0) {
        serviceChargePayload.push({
          RoomID: roomData.roomNumber,
          ServiceType: "อื่นๆ",
          Amount: roomData.Addon,
          Month: month,
          Year: year,
          Note: roomData.otherDetails,
        });
      }

      if (roomData.initialDeposit) {
        serviceChargePayload.push({
          RoomID: roomData.roomNumber,
          ServiceType: "ค่าประกันแรกเข้า",
          Amount: 10000,
          Month: month,
          Year: year,
          Note: undefined,
        });
      }

      for (const charge of serviceChargePayload) {
        await CreateServiceCharge(charge);
      }

      message.success("บันทึกข้อมูลสำเร็จ!");
    } catch (error) {
      console.error("Error saving data:", error);
      message.error("เกิดข้อผิดพลาดในการบันทึกข้อมูล");
    }
  };

  return (
        <div
          style={{
            width: "100vw",
            height: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            backgroundColor: "#e6f7ff",
            padding: "20px",
          }}
        >
          <Card
            style={{
              borderRadius: "10px",
              backgroundColor: "#ffffff",
              width: "100%",
              maxWidth: "1200px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
              padding: "20px",
            }}
        >
        <Row justify="center" style={{ marginBottom: "20px" }}>
          <Col>
            <Title level={2} style={{ textAlign: "center", color: "#40a9ff" }}>
              ค่าใช้จ่ายเพิ่มเติม
            </Title>
          </Col>
        </Row>
        <Form layout="vertical">
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="เดือนและปี">
                <DatePicker
                  placeholder="เลือกเดือนและปี"
                  picker="month"
                  onChange={(date, dateString) => handleInputChange("month", dateString)}
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="รหัสห้องพัก">
                <Select
                  placeholder="เลือกหมายเลขห้อง"
                  onChange={(value) => handleInputChange("roomNumber", value)}
                  style={{ width: "100%" }}
                >
                  {roomOptions.map((room) => (
                    <Option key={room.id} value={room.id}>
                      {room.roomNumber}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="จำนวนครั้งค่าทำความสะอาด">
                <InputNumber
                  min={0}
                  value={roomData.cleaningCount || 0}
                  onChange={(value) => handleInputChange("cleaningCount", value)}
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="ค่าทำความสะอาด (บาท)">
                <InputNumber
                  min={0}
                  value={roomData.cleaningFee || 0}
                  onChange={(value) => handleInputChange("cleaningFee", value)}
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="จำนวนครั้งค่าส่วนกลาง">
                <InputNumber
                  min={0}
                  value={roomData.commonAreaCount || 0}
                  onChange={(value) => handleInputChange("commonAreaCount", value)}
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="ค่าส่วนกลาง (บาท)">
                <InputNumber
                  min={0}
                  value={roomData.commonAreaFee || 0}
                  onChange={(value) => handleInputChange("commonAreaFee", value)}
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item label="รายการเพิ่มเติม">
            <Checkbox.Group
              onChange={(checkedValues) => handleInputChange("additionalItems", checkedValues)}
              style={{ width: "100%" }}
            >
              <Col span={8}>
                <Checkbox value="อื่นๆ">อื่นๆ</Checkbox>
              </Col>
            </Checkbox.Group>
          </Form.Item>

          <Row gutter={16}>
            <Col span={12}>
              <Form.Item label="ระบุรายละเอียด (กรณีเลือก 'อื่นๆ')">
                <Input
                  placeholder="โปรดระบุ"
                  value={roomData.otherDetails || ""}
                  onChange={(e) => handleInputChange("otherDetails", e.target.value)}
                  disabled={!roomData.additionalItems?.includes("อื่นๆ")}
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="อื่นๆ (บาท)">
                <InputNumber
                  min={0}
                  value={roomData.Addon || 0}
                  onChange={(value) => handleInputChange("Addon", value)}
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item>
            <Checkbox
              checked={roomData.initialDeposit}
              onChange={(e) => handleInputChange("initialDeposit", e.target.checked)}
            >
              ค่าประกันแรกเข้า (10,000 บาท)
            </Checkbox>
          </Form.Item>

          <Form.Item label="รวมทั้งหมด (บาท)">
            <InputNumber
              value={roomData.totalCost}
              disabled
              style={{ width: "100%", fontWeight: "bold" }}
            />
          </Form.Item>

          <div style={{ textAlign: "center", marginTop: "20px" }}>
            <Button
              type="primary"
              onClick={handleSave}
              style={{
                marginRight: "10px",
                backgroundColor: "#40a9ff",
                borderColor: "#40a9ff",
              }}
            >
              บันทึก
            </Button>
            <Button
              danger
              onClick={() =>
                setRoomData({
                  month: "",
                  roomNumber: "",
                  serviceCount: 0,
                  cleaningFee: 0,
                  parkingFee: 0,
                  commonAreaFee: 0,
                  totalCost: 0,
                  initialDeposit: false,
                })
              }
              style={{ marginRight: "10px" }}
            >
              ยกเลิก
            </Button>
          </div>
        </Form>
      </Card>
    </div>
  );
};

export default AdditionalExpenses;
