import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Table, Button, Card, Row, Col, Tag, notification, Spin } from "antd";
import {
  DownloadOutlined,
  CreditCardOutlined,
  PaperClipOutlined,
} from "@ant-design/icons";
import {
  GetBillByMemberID,
  GetGeneratedPDFByBillingID,
  SavePDFLog,
  GetUsageByYearMonth,
  GetFees,
  GetServiceByYearMonth,
} from "../../../services/https";
import { Fee } from "../../../interfaces/IFee";
import { BillRecord } from "../../../interfaces/PreviewBillType";

const MyBills: React.FC = () => {
  const apiUrl = "https://api.stay-ease.online";
  const [bills, setBills] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusBill , setStatusBill] = useState();
  const navigate = useNavigate();

  // ดึงข้อมูล memberID และ employeeID จาก localStorage
  const memberId = localStorage.getItem("memberID");
  console.log(memberId);

  const fetchBills = async () => {
    if (!memberId) {
      notification.error({
        message: "ไม่พบข้อมูลสมาชิก",
        description: "กรุณาเข้าสู่ระบบอีกครั้ง",
      });
      return;
    }

    try {
      setLoading(true);

      const response = await GetBillByMemberID(Number(memberId));

      // ดึงข้อมูลทั้งหมด
      const billsWithDetails = await Promise.all(
        response.map(async (bill: any) => {
          try {
            const billDate = new Date(bill.BillDate);
            const year = billDate.getFullYear();
            const month = billDate.getMonth() + 1;

            // ดึงข้อมูล Usage และ ServiceCharge เฉพาะ RoomID
            const usageResponse = await GetUsageByYearMonth({
              Year: year,
              Month: month,
            });

            const serviceResponse = await GetServiceByYearMonth({
              Year: year,
              Month: month,
            });

            // ดึงข้อมูลค่าธรรมเนียม
            const feesResponse = await GetFees();

            // ดึง FeeRate สำหรับค่าน้ำและค่าไฟ
            const waterRate =
              feesResponse?.data?.find((fee: Fee) => fee.FeeType === "Water")
                ?.FeeRate || 0;
            const electricityRate =
              feesResponse?.data?.find(
                (fee: Fee) => fee.FeeType === "Electricity"
              )?.FeeRate || 0;

            // ดึง RoomID ที่เกี่ยวข้องกับ MemberID
            const roomId = bill.Room?.ID; // หรือ bill.RoomID

            // ดึงข้อมูล Usage ทั้งหมดที่เกี่ยวข้องกับ RoomID นี้
            const usagesForRoom = usageResponse.data.filter(
              (usage: any) => usage.RoomID === roomId
            );

            // รวมหน่วยค่าน้ำและค่าไฟทั้งหมด
            const totalWaterUsed = usagesForRoom.reduce(
              (sum: number, usage: any) => sum + (usage.WaterUsed || 0),
              0
            );

            const totalElectricityUsed = usagesForRoom.reduce(
              (sum: number, usage: any) => sum + (usage.ElectricityUsed || 0),
              0
            );

            // คำนวณค่าธรรมเนียม
            const waterFee = totalWaterUsed * waterRate;
            const electricityFee = totalElectricityUsed * electricityRate;

            const statusbill = bill.BillStatusID;
            setStatusBill(statusbill);

            // คำนวณค่าใช้จ่ายอื่นๆ เฉพาะ RoomID
            interface Service {
              RoomID: number;
              Amount: number;
            }

            const serviceFee = serviceResponse?.data?.reduce(
              (sum: number, service: Service) => {
                if (service.RoomID === roomId) {
                  return sum + service.Amount;
                }
                return sum;
              },
              0
            );

            // ดึง PDF ที่เกี่ยวข้อง
            const pdfResponse = await GetGeneratedPDFByBillingID(bill.ID);
            const filePath =
              pdfResponse.length > 0 ? pdfResponse[0].FilePath : null;

            return {
              id: bill.ID,
              month: `${billDate.getFullYear()}-${billDate.getMonth() + 1}`,
              rent: bill.Room?.RoomRent || 0,
              water: waterFee,
              electricity: electricityFee,
              serviceFee: serviceFee || 0,
              total:
                (bill.Room?.RoomRent || 0) +
                waterFee +
                electricityFee +
                (serviceFee || 0),
              status: statusbill,
              filePath,
            };
          } catch (error) {
            console.error(
              `Error fetching usage for bill ID ${bill.ID}:`,
              error
            );
            return { ...bill, water: 0, electricity: 0, filePath: null };
          }
        })
      );

      const latestBills = billsWithDetails.reduce((acc, bill) => {
        const existingBill = acc[bill.month];
        if (
          !existingBill ||
          new Date(bill.billDate) > new Date(existingBill.billDate)
        ) {
          acc[bill.month] = bill;
        }
        return acc;
      }, {});

      setBills(Object.values(latestBills));
    } catch (error) {
      console.error("Error fetching bills:", error);
      // notification.error({
      //   message: "เกิดข้อผิดพลาด",
      //   description: "ไม่สามารถโหลดข้อมูลบิลได้",
      // });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBills();
  }, [memberId]);

  const handleViewPDF = (filePath: string | null) => {
    if (!filePath) {
      notification.warning({
        message: "ไม่มีไฟล์ PDF",
        description: "ไม่พบไฟล์ PDF สำหรับบิลนี้",
      });
      return;
    }

    const fullUrl = `${apiUrl}/${filePath}`; // ใช้ URL ที่สมบูรณ์
    console.log("Full URL:", fullUrl);

    try {
      window.open(fullUrl, "_blank"); // เปิดไฟล์ในแท็บใหม่
    } catch (error) {
      console.error("Error viewing PDF:", error);
      notification.error({
        message: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถแสดงไฟล์ PDF ได้",
      });
    }
  };

  const handleDownload = async (
    filePath: string | null,
    pdfName: string,
    billingId: number
  ) => {
    if (!filePath) {
      notification.warning({
        message: "ไม่มีไฟล์ PDF",
        description: "ไม่พบไฟล์ PDF สำหรับบิลนี้",
      });
      return;
    }

    const fullUrl = `${apiUrl}/${filePath}`; // ใช้ URL ที่สมบูรณ์
    console.log("Downloading from URL:", fullUrl);

    try {
      const response = await fetch(fullUrl);
      if (!response.ok) {
        throw new Error("Failed to fetch file");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = pdfName; // ตั้งชื่อไฟล์
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      // บันทึก log สำหรับการดาวน์โหลดสำเร็จ
      await SavePDFLog({
        BillingID: billingId,
        PDFStatusID: 1, // Success
        MemberID: Number(memberId) || 0,
      });

      notification.success({
        message: "ดาวน์โหลดสำเร็จ",
        description: `ไฟล์ ${pdfName} ถูกดาวน์โหลดเรียบร้อยแล้ว`,
      });
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : "Unknown error";

      console.error("Error downloading PDF:", errorMessage);

      // บันทึก log สำหรับการดาวน์โหลดล้มเหลว
      await SavePDFLog({
        BillingID: billingId,
        PDFStatusID: 2, // Failure
        MemberID: Number(memberId) || 0,
        ErrorMessage: errorMessage,
      });

      notification.error({
        message: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถดาวน์โหลดไฟล์ PDF ได้",
      });
    }
  };

  const handlePayment = (billingID: number) => {
    console.log("Navigating with billID:", billingID); // ตรวจสอบค่าก่อน
    navigate(`/payment/create/${billingID}`, { state: { billID: billingID, memberID: memberId } });

  };

  const columns = [
    {
      title: "รอบบิล",
      dataIndex: "month",
      key: "month",
      align: "center" as "center",
      render: (text: string) => <span>{text}</span>,
    },
    {
      title: "ค่าเช่า (THB)",
      dataIndex: "rent",
      key: "rent",
      align: "right" as "right",
      render: (value: number) => value.toLocaleString("th-TH"),
    },
    {
      title: "ค่าน้ำ (THB)",
      dataIndex: "water",
      key: "water",
      align: "right" as "right",
      render: (value: number) =>
        value > 0 ? value.toLocaleString("th-TH") : "-",
    },
    {
      title: "ค่าไฟ (THB)",
      dataIndex: "electricity",
      key: "electricity",
      align: "right" as "right",
      render: (value: number) =>
        value > 0 ? value.toLocaleString("th-TH") : "-",
    },
    {
      title: "อื่นๆ (THB)",
      dataIndex: "serviceFee",
      key: "serviceFee",
      align: "right" as "right",
      render: (value: number) =>
        value > 0 ? value.toLocaleString("th-TH") : "-",
    },
    {
      title: "ยอดรวม (THB)",
      dataIndex: "total",
      key: "total",
      align: "right" as "right",
      render: (value: number) => (
        <span style={{ fontWeight: "bold" }}>
          {value.toLocaleString("th-TH")}
        </span>
      ),
    },
    {
      title: "สถานะ",
      dataIndex: "status",
      key: "status",
      align: "center" as "center",
      render: (status: number) =>
        status === 2 ? (
          <Tag
            color="green"
            style={{ borderRadius: "12px", padding: "4px 10px" }}
          >
            ชำระแล้ว
          </Tag>
        ) : (
          <Tag
            color="red"
            style={{ borderRadius: "12px", padding: "4px 10px" }}
          >
            ยังไม่ได้ชำระ
          </Tag>
        ),
    },
    {
      title: "การกระทำ",
      key: "action",
      align: "center" as "center",
      render: (_: unknown, record: BillRecord) => (
        <Row gutter={8} justify="center">
          <Col>
            <Button
              icon={<PaperClipOutlined />}
              onClick={() => handleViewPDF(record.filePath)}
              disabled={!record.filePath}
              style={{
                backgroundColor: "rgb(255, 142, 166)",
                border: "none",
                color: "#000",
              }}
            >
              ดู PDF
            </Button>
          </Col>
          <Col>
            <Button
              icon={<DownloadOutlined />}
              onClick={() =>
                handleDownload(
                  record.filePath,
                  `${record.month}_bill.pdf`,
                  record.id
                )
              }
              disabled={!record.filePath}
              style={{
                backgroundColor: "#1890ff",
                border: "none",
                color: "#000",
              }}
            >
              ดาวน์โหลด
            </Button>
          </Col>
          <Col>
          <Button
              type="primary"
              icon={<CreditCardOutlined />}
              onClick={() => handlePayment(record.id)} // เพิ่มการเรียก handlePayment
              style={{ borderRadius: "8px" }}
              disabled={statusBill===2}
            >
              ชำระเงิน
            </Button>
          </Col>
        </Row>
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
        <h2 style={{ margin: 0, fontWeight: "bold" }}>บิลของฉัน</h2>
      </Card>
      {loading ? (
        <div style={{ textAlign: "center", padding: "20px" }}>
          <Spin size="large" tip="กำลังโหลดบิล..." />
        </div>
      ) : bills.length > 0 ? (
        <Table
          columns={columns}
          dataSource={bills}
          rowKey="id"
          bordered
          pagination={{ pageSize: 5 }}
        />
      ) : (
        <p style={{ textAlign: "center", color: "gray" }}>
          ไม่มีบิลค่าใช้จ่ายในขณะนี้
        </p>
      )}
    </Card>
  );
};

export default MyBills;
