import { useState, useEffect, useRef } from "react";
import {
  Card,
  Button,
  Table,
  Tag,
  Modal,
  DatePicker,
  notification,
} from "antd";
import {
  CheckCircleOutlined,
  ExclamationCircleOutlined,
  EyeOutlined,
  SendOutlined,
} from "@ant-design/icons";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import moment from "moment";
import logo from "../../../assets/logo.png";
import {
  GetRooms,
  GetFees,
  GetUsageByYearMonth,
  GetServiceByYearMonth,
  GetMembers,
  GetContracts,
  CreateBill,
  UploadGeneratedPDF,
} from "../../../services/https/index.tsx";
import { RoomInterface } from "../../../interfaces/Room.ts";
import { ServiceCharge as ServiceInterface } from "../../../interfaces/IServiceCharge.ts";
import { Usage as UsageInterface } from "../../../interfaces/IUsage.ts";
import { Fee as FeeInterface } from "../../../interfaces/IFee.ts";
import { ContractInterface } from "../../../interfaces/IContract.ts";
import { BillInterface } from "../../../interfaces/IBill.ts";
import {
  PreviewBillType,
  RecordType,
} from "../../../interfaces/PreviewBillType.ts";

const BillManagement = () => {
  const [selectedBillingCycle, setSelectedBillingCycle] = useState("2023-12");
  const [data, setData] = useState([]);
  const [fees, setFees] = useState<FeeInterface[]>([]);
  const [rooms, setRooms] = useState([]);
  const [members, setMembers] = useState([]);
  const [contracts, setContracts] = useState([]);
  const [isPreviewModalVisible, setIsPreviewModalVisible] = useState(false);
  const [previewBill, setPreviewBill] = useState<PreviewBillType | null>(null);
  const billPreviewRef = useRef(null);

  console.log(rooms,members,contracts);

  const fetchData = async () => {
    try {
      if (!selectedBillingCycle) return;
      const [Year, Month] = selectedBillingCycle.split("-").map(Number);

      const [
        usageResponse,
        serviceResponse,
        feesResponse,
        roomsResponse,
        memberResponses,
        contractResponse,
      ] = await Promise.all([
        GetUsageByYearMonth({ Year, Month }),
        GetServiceByYearMonth({ Year, Month }),
        GetFees(),
        GetRooms(),
        GetMembers(),
        GetContracts(),
      ]);

      console.log("Usage Response:", usageResponse);
      console.log("Service Response:", serviceResponse);
      console.log("Con Response:", contractResponse);

      const formattedServices = serviceResponse?.data
        ? serviceResponse.data.map((service: ServiceInterface) => ({
            ...service,
            year: Year,
            month: Month,
            roomId: service.RoomID,
          }))
        : [];

      const formattedUsages = usageResponse?.data
        ? usageResponse.data.map((usage: UsageInterface) => ({
            ...usage,
            year: Year,
            month: Month,
            roomId: usage.RoomID,
          }))
        : [];

      const formattedContract = contractResponse?.data
        ? contractResponse.data.map((c: ContractInterface) => ({
            ...c,
            roomId: c.room_id || null,
            member: c.member || null,
            memberId: c.member_id || null,
            FirstName: c.member?.FirstName || "ไม่ระบุ",
            LastName: c.member?.LastName || "ไม่ระบุ",
          }))
        : [];

      const mergedData = roomsResponse.data
        .filter((room: RoomInterface) => {
          const usageExists = formattedUsages.some(
            (u: UsageInterface) => u.RoomID === room.ID
          );
          const serviceExists = formattedServices.some(
            (s: ServiceInterface) => s.RoomID === room.ID
          );
          return usageExists || serviceExists;
        })
        .map((room: RoomInterface) => {
          const usage =
            formattedUsages.find((u: UsageInterface) => u.RoomID === room.ID) ||
            {};
          const services = formattedServices.filter(
            (s: ServiceInterface) => s.RoomID === room.ID
          );
          const depositService = services.find(
            (s: ServiceInterface) => s.ServiceType === "ค่าประกันแรกเข้า"
          );
          const deposit = depositService ? depositService.Amount : 0;
          const contract = formattedContract.find(
            (c: ContractInterface) => c.roomId === room.ID
          );

          const resident = contract?.member
            ? `${contract.member.FirstName || ""} ${
                contract.member.LastName || ""
              }`.trim()
            : "ไม่ระบุ";

          const memberID = contract?.memberId || null;

          // คำนวณค่าต่าง ๆ
          const waterFee =
            fees.find((fee: FeeInterface) => fee.FeeType === "Water")
              ?.FeeRate || 0;
          const electricityFee =
            fees.find((fee: FeeInterface) => fee.FeeType === "Electricity")
              ?.FeeRate || 0;

          const waterTotal = (usage.WaterUsed || 0) * waterFee;
          const electricityTotal =
            (usage.ElectricityUsed || 0) * electricityFee;
          const serviceTotal = services.reduce(
            (sum: number, service: ServiceInterface) => sum + service.Amount,
            0
          );

          return {
            MemberID: memberID,
            RoomID: room.ID,
            room: room.RoomName || "ไม่ระบุ",
            resident: resident,
            roomrent: room.RoomRent || 0,
            water: {
              units: usage.WaterUsed || 0,
              unitPrice: waterFee,
            },
            electricity: {
              units: usage.ElectricityUsed || 0,
              unitPrice: electricityFee,
            },
            otherCharges: serviceTotal,
            deposit: deposit,
            total: waterTotal + electricityTotal + serviceTotal + deposit,
            note: services
              .map((s: ServiceInterface) => s.ServiceType)
              .join(", "),
            status: usage.status || "ยังไม่ชำระ",
          };
        });

      setData(mergedData);

      setFees(feesResponse.data);
      setRooms(roomsResponse.data);
      setMembers(memberResponses.data);
      setContracts(contractResponse.data);
    } catch (error) {
      console.error("Error fetching data:", error);
      // notification.error({
      //   message: "เกิดข้อผิดพลาด",
      //   description: "ไม่สามารถดึงข้อมูลได้",
      // });
    }
  };

  useEffect(() => {
    fetchData();
  }, [selectedBillingCycle]);

  const calculateTotal = (record: {
    water: {
      units: number;
      unitPrice: number;
    };
    electricity: {
      units: number;
      unitPrice: number;
    };
    roomrent: number;
    otherCharges: number;
  }): number => {
    const waterTotal =
      (record.water.units || 0) * (record.water.unitPrice || 0);
    const electricityTotal =
      (record.electricity.units || 0) * (record.electricity.unitPrice || 0);
    const roomRentTotal = record.roomrent || 0;
    const otherCharges = record.otherCharges || 0;

    return waterTotal + electricityTotal + roomRentTotal + otherCharges;
  };

  const handleSendBill = async (record: RecordType) => {
    try {
      // เปิด Modal เพื่อให้พรีวิวเรนเดอร์ก่อน
      setIsPreviewModalVisible(true);
      await new Promise((resolve) => setTimeout(resolve, 500)); // รอให้ Modal แสดงผล

      // ตรวจสอบว่า billPreviewRef มี DOM ที่สมบูรณ์
      const input = billPreviewRef.current;
      if (!input) {
        throw new Error("Cannot find bill preview element");
      }

      // ใช้ html2canvas เพื่อสร้าง Canvas จาก DOM
      const canvas = await html2canvas(input, {
        scale: 2, // เพิ่มความคมชัดของ Canvas
        useCORS: true, // ใช้ CORS เพื่อดึงภาพจาก URL อื่น
        allowTaint: false, // ป้องกันการดึงข้อมูลที่ไม่ปลอดภัย
      });

      if (!canvas) {
        throw new Error("Canvas generation failed.");
      }

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", [canvas.width / 3, canvas.height / 3]);
      pdf.addImage(imgData, "PNG", 0, 0, canvas.width / 3, canvas.height / 3);

      const blob = pdf.output("blob");
      const file = new File([blob], `invoice_${record.room}.pdf`, {
        type: "application/pdf",
      });

      // สร้างบิลในฐานข้อมูล
      const today = new Date();
      const dueDate = new Date();
      if (today.getDate() > 5) {
        dueDate.setMonth(today.getMonth() + 1);
      }
      dueDate.setDate(5);
      dueDate.setHours(17, 0, 0, 0); 
      
      const billingPayload: BillInterface = {
        BillDate: today,
        DueDate: dueDate,
        Note: record.note,
        Total: calculateTotal(record),
        RoomID: record.RoomID,
        MemberID: record.MemberID,
        BillStatusID: 1,
        InvoiceNumber: `INV-${record.room}-${moment().format("YYYY-MM-DD")}`,
      };

      const createBillResponse = await CreateBill(billingPayload);
      console.log("Billing created successfully:", createBillResponse);

      const billingID = createBillResponse?.data?.ID;
      if (!billingID) {
        throw new Error("BillingID is missing or invalid");
      }

      const uploadResponse = await UploadGeneratedPDF({
        billingID,
        file,
      });

      if (!uploadResponse || !uploadResponse.filePath) {
        throw new Error("PDF upload failed or no filePath returned.");
      }

      const filePath = uploadResponse.filePath;
      console.log("Uploaded PDF filePath:", filePath);

      notification.success({
        message: "ส่งบิลสำเร็จ",
        description: `บิลของห้อง ${record.room} ถูกส่งและอัปโหลดแล้ว`,
      });

      fetchData();
    } catch (error) {
      console.error("Error sending and uploading bill:", error);
      notification.error({
        message: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถส่งและอัปโหลดบิลได้",
      });
    }
  };

  const handlePreviewBill = (record: RecordType) => {
    const waterTotal =
      (record.water.units || 0) * (record.water.unitPrice || 0);
    const electricityTotal =
      (record.electricity.units || 0) * (record.electricity.unitPrice || 0);
    const total =
      record.roomrent + waterTotal + electricityTotal + record.otherCharges;

    setPreviewBill({
      ...record,
      
      invoiceNumber: `INV-${record.room}-${moment().format("YYYY-MM-DD")}`,
      invoiceDate: moment().format("DD/MM/YYYY"),
      companyName: "หอพัก EasyEase Apartment",
      companyAddress:
        "111 ถนนมหาวิทยาลัย ตำบลสุรนารี อำเภอเมือง จังหวัดนครราชสีมา 30000",
      companyTaxId: "1234567890999",
      companyPhone: "02-123-4567",
      companyEmail: "easy@ease.com",
      totalWater: waterTotal,
      totalElectricity: electricityTotal,
      total,
      resident: record.resident || "ไม่ระบุ",
    });
    setIsPreviewModalVisible(true);
  };

  useEffect(() => {
    console.log("PreviewBill State Updated:", previewBill);
  }, [previewBill]);

  type StatusType = "Paid" | "Unpaid" | "Pending";

  const columns = [
    {
      title: "ห้อง",
      dataIndex: "room",
      key: "room",
    },
    {
      title: "ชื่อผู้อาศัย",
      dataIndex: "resident",
      key: "resident",
    },
    {
      title: "ค่าเช่าห้อง",
      dataIndex: "roomrent",
      key: "roomrent",
    },
    {
      title: "ค่าน้ำ (หน่วย x ราคาต่อหน่วย)",
      key: "water",
      render: (_: any, record: RecordType) => {
        if (!fees || fees.length === 0) return "กำลังโหลดข้อมูล...";
        if (record.water.units === 0) return "0";
        const waterUnits = record.water.units || "-";
        const waterUnitPrice = record.water.unitPrice || "-";
        return `${waterUnits} x ${waterUnitPrice}`;
      },
    },
    {
      title: "ค่าน้ำรวม (บาท)",
      key: "totalWater",
      render: (_: any, record: RecordType) => {
        const waterUnits = record.water.units || 0;
        const waterUnitPrice = record.water.unitPrice || 0;
        const totalWater = waterUnits * waterUnitPrice;
        return totalWater;
      },
    },
    {
      title: "ค่าไฟ (หน่วย x ราคาต่อหน่วย)",
      key: "electricity",
      render: (_: any, record: RecordType) => {
        if (!fees || fees.length === 0) return "กำลังโหลดข้อมูล...";
        if (record.electricity.units === 0) return "0";
        const electricityUnits = record.electricity.units || "-";
        const electricityUnitPrice = record.electricity.unitPrice || "-";
        return `${electricityUnits} x ${electricityUnitPrice}`;
      },
    },
    {
      title: "ค่าไฟรวม (บาท)",
      key: "totalElectricity",
      render: (_: any, record: RecordType) => {
        const electricityUnits = record.electricity.units || 0;
        const electricityUnitPrice = record.electricity.unitPrice || 0;
        const totalElectricity = electricityUnits * electricityUnitPrice;
        return totalElectricity;
      },
    },
    {
      title: "ค่าใช้จ่ายอื่นๆ (บาท)",
      dataIndex: "otherCharges",
      key: "otherCharges",
    },
    {
      title: "ยอดรวม (บาท)",
      key: "total",
      render: (_: any, record: RecordType) => calculateTotal(record),
    },
    {
      title: "สถานะ",
      dataIndex: "status",
      key: "status",
      render: (status: StatusType) =>
        status === "Paid" ? (
          <Tag
            icon={<CheckCircleOutlined />}
            color="green"
            style={{ borderRadius: "8px", padding: "5px 10px" }}
          >
            ชำระแล้ว
          </Tag>
        ) : (
          <Tag
            icon={<ExclamationCircleOutlined />}
            color="red"
            style={{ borderRadius: "8px", padding: "5px 10px" }}
          >
            ยังไม่ชำระ
          </Tag>
        ),
    },
    {
      title: "จัดการ",
      key: "action",
      render: (_: any, record: RecordType) => (
        <>
          <Button
            type="default"
            icon={<EyeOutlined />}
            onClick={() => handlePreviewBill(record)}
            style={{
              borderRadius: "8px",
              background: "rgb(255, 142, 166)",
              color: "rgb(255, 255, 255)",
            }}
          >
            พรีวิว
          </Button>
          <Button
            type="default"
            icon={<SendOutlined />}
            onClick={() => handleSendBill(record)}
            style={{
              borderRadius: "8px",
              backgroundColor: "#1890ff",
              color: "#fff",
            }}
          >
            ส่งบิล
          </Button>
        </>
      ),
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
        <h2 style={{ margin: 0, fontWeight: "bold" }}>รอบบิล</h2>
      </Card>
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <DatePicker
          picker="month"
          onChange={(date) => {
            if (date) {
              const newCycle = date.format("YYYY-MM");
              setSelectedBillingCycle(newCycle);
            }
          }}
          format="YYYY-MM"
          placeholder="เลือกเดือนและปี"
        />
      </div>

      <Table
        columns={columns}
        dataSource={data}
        rowKey={(record) => record.RoomID}
        bordered
        style={{
          borderRadius: "12px",
          border: "1px solid #e6f7ff",
          backgroundColor: "#ffffff",
          boxShadow: "0 4px 8px rgba(0, 0, 0, 0.05)",
        }}
      />

      <Modal
        title="พรีวิวบิล"
        open={isPreviewModalVisible}
        onCancel={() => setIsPreviewModalVisible(false)}
        footer={[
          <Button
            key="ok"
            type="primary"
            onClick={() => setIsPreviewModalVisible(false)}
          >
            ตกลง
          </Button>,
        ]}
        width="90%"
        style={{
          top: 20,
          maxWidth: "100%",
        }}
      >
        <div
          ref={billPreviewRef}
          id="bill-preview"
          style={{
            width: "210mm",
            height: "297mm",
            backgroundColor: "#fff",
            padding: "20px",
            border: "1px solid #e0e0e0",
            borderRadius: "8px",
            boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
            fontFamily: "Arial, sans-serif",
            overflow: "auto",
          }}
        >
          {previewBill && (
            <div>
              <div style={{ marginBottom: "20px", textAlign: "center" }}>
                <img
                  src={logo}
                  alt="Logo"
                  style={{ maxWidth: "100px", marginBottom: "10px" }}
                />
                <h2>{previewBill.companyName || "หอพัก EasyEase Apartment"}</h2>
                <p>
                  ที่อยู่:{" "}
                  {previewBill.companyAddress ||
                    "111 ถนนมหาวิทยาลัย ตำบลสุรนารี อำเภอเมือง จังหวัดนครราชสีมา 30000"}
                </p>
                <p>
                  เลขประจำตัวผู้เสียภาษี:{" "}
                  {previewBill.companyTaxId || "1234567890999"}
                </p>
                <p>โทร: {previewBill.companyPhone || "0-4422-3000"}</p>
                <p>อีเมล: {previewBill.companyEmail || "easy@ease.com"}</p>
              </div>

              <div style={{ marginBottom: "20px", textAlign: "right" }}>
                <h3>ใบแจ้งหนี้</h3>
                <p>เลขที่: {previewBill.invoiceNumber}</p>
                <p>
                  วันที่: {moment(previewBill.BillDate).format("DD/MM/YYYY")}
                </p>
                <p>
                  วันครบกำหนดชำระ:{" "}
                  {moment().add(1, "months").set("date", 5).format("DD/MM/YYYY")}
                </p>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <h3>ข้อมูลผู้เช่า</h3>
                <p>ชื่อ: {previewBill.resident}</p>
                <p>ห้อง: {previewBill.room}</p>
              </div>

              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  marginBottom: "20px",
                  textAlign: "left",
                }}
              >
                <thead>
                  <tr>
                    <th
                      style={{
                        borderBottom: "1px solid #ddd",
                        padding: "8px",
                      }}
                    >
                      ลำดับ
                    </th>
                    <th
                      style={{
                        borderBottom: "1px solid #ddd",
                        padding: "8px",
                      }}
                    >
                      รายการ
                    </th>
                    <th
                      style={{
                        borderBottom: "1px solid #ddd",
                        textAlign: "center",
                        padding: "8px",
                      }}
                    >
                      จำนวน
                    </th>
                    <th
                      style={{
                        borderBottom: "1px solid #ddd",
                        textAlign: "center",
                        padding: "8px",
                      }}
                    >
                      หน่วย
                    </th>
                    <th
                      style={{
                        borderBottom: "1px solid #ddd",
                        textAlign: "right",
                        padding: "8px",
                      }}
                    >
                      ราคาต่อหน่วย (บาท)
                    </th>
                    <th
                      style={{
                        borderBottom: "1px solid #ddd",
                        textAlign: "right",
                        padding: "8px",
                      }}
                    >
                      จำนวนเงิน (บาท)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td style={{ padding: "8px", textAlign: "center" }}>1</td>
                    <td style={{ padding: "8px" }}>ค่าเช่าห้องพัก</td>
                    <td style={{ padding: "8px", textAlign: "center" }}>1</td>
                    <td style={{ padding: "8px", textAlign: "center" }}>
                      เดือน
                    </td>
                    <td style={{ padding: "8px", textAlign: "right" }}>
                      {previewBill.roomrent}
                    </td>
                    <td style={{ padding: "8px", textAlign: "right" }}>
                      {previewBill.roomrent}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "8px", textAlign: "center" }}>2</td>
                    <td style={{ padding: "8px" }}>ค่าน้ำ</td>
                    <td style={{ padding: "8px", textAlign: "center" }}>
                      {previewBill.water.units}
                    </td>
                    <td style={{ padding: "8px", textAlign: "center" }}>
                      หน่วย
                    </td>
                    <td style={{ padding: "8px", textAlign: "right" }}>
                      {previewBill.water.unitPrice}
                    </td>
                    <td style={{ padding: "8px", textAlign: "right" }}>
                      {previewBill.totalWater}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "8px", textAlign: "center" }}>3</td>
                    <td style={{ padding: "8px" }}>ค่าไฟฟ้า</td>
                    <td style={{ padding: "8px", textAlign: "center" }}>
                      {previewBill.electricity.units}
                    </td>
                    <td style={{ padding: "8px", textAlign: "center" }}>
                      หน่วย
                    </td>
                    <td style={{ padding: "8px", textAlign: "right" }}>
                      {previewBill.electricity.unitPrice}
                    </td>
                    <td style={{ padding: "8px", textAlign: "right" }}>
                      {previewBill.totalElectricity}
                    </td>
                  </tr>
                  <tr>
                    <td style={{ padding: "8px", textAlign: "center" }}>4</td>
                    <td style={{ padding: "8px" }}>อื่นๆ</td>
                    <td style={{ padding: "8px", textAlign: "center" }}>1</td>
                    <td style={{ padding: "8px", textAlign: "center" }}>
                      เดือน
                    </td>
                    <td style={{ padding: "8px", textAlign: "right" }}>
                      {previewBill.otherCharges}
                    </td>
                    <td style={{ padding: "8px", textAlign: "right" }}>
                      {previewBill.otherCharges}
                    </td>
                  </tr>
                  <tr>
                    <td
                      colSpan={6}
                      style={{
                        padding: "8px",
                        textAlign: "left",
                        fontStyle: "italic",
                        color: "#555",
                      }}
                    >
                      หมายเหตุ: {previewBill.note || "ไม่มีหมายเหตุ"}
                    </td>
                  </tr>
                </tbody>
                <tfoot>
                  <tr>
                    <td
                      colSpan={5}
                      style={{
                        textAlign: "right",
                        padding: "50px",
                        fontWeight: "bold",
                      }}
                    >
                      รวมทั้งหมด
                    </td>
                    <td
                      style={{
                        textAlign: "right",
                        padding: "8px",
                        fontWeight: "bold",
                      }}
                    >
                      {previewBill.total}
                    </td>
                  </tr>
                  <tr>
                    <td
                      colSpan={6}
                      style={{
                        textAlign: "center",
                        padding: "8px",
                        fontStyle: "italic",
                        color: "red",
                      }}
                    >
                      กรุณาชำระภายในวันที่ 5 ของทุกเดือน
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>
      </Modal>
    </Card>
  );
};

export default BillManagement;
