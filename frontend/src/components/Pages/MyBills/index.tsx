import React, { useEffect, useState } from "react";
import { Table, Button, Card, Row, Col, Tag, notification, Spin } from "antd";
import { DownloadOutlined, CreditCardOutlined, PaperClipOutlined } from "@ant-design/icons";
import { GetBillByMemberID, GetGeneratedPDFByBillingID, SavePDFLog } from "../../../services/https";

const MyBills: React.FC = () => {
  const apiUrl = "http://localhost:8000"; // ตั้งค่า API URL
  const [bills, setBills] = useState<any[]>([]); // เก็บข้อมูลบิล
  const [loading, setLoading] = useState(true); // สถานะโหลดข้อมูล
  const [memberId] = useState<number | null>(1); // กำหนดค่า MemberID (ควรรับจากการล็อกอิน)

  const fetchBills = async () => {
    if (!memberId) return;

    try {
      setLoading(true);
      const response = await GetBillByMemberID(memberId);

      // Map ข้อมูลเพื่อเพิ่มไฟล์ PDF
      const billsWithPDF = await Promise.all(
        response.map(async (bill: any) => {
          try {
            const pdfResponse = await GetGeneratedPDFByBillingID(bill.ID);
            const filePath = pdfResponse.length > 0 ? pdfResponse[0].FilePath : null;
            return {
              id: bill.ID,
              month: bill.BillDate
                ? new Date(bill.BillDate).toLocaleString("th-TH", {
                    month: "long",
                    year: "numeric",
                  })
                : "ไม่ระบุ",
              rent: bill.Room?.RoomRent || 0,
              water: bill.WaterFee || 0,
              electricity: bill.ElectricityFee || 0,
              serviceFee: bill.ServiceFee || 0,
              total: bill.Total || 0,
              status: bill.BillStatus?.StatusName || "unknown",
              filePath,
            };
          } catch {
            return { ...bill, filePath: null };
          }
        })
      );

      setBills(billsWithPDF);
    } catch (error) {
      notification.error({
        message: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถโหลดข้อมูลบิลได้",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBills();
  }, [memberId]);

  const columns = [
    {
      title: "เดือน",
      dataIndex: "month",
      key: "month",
      align: "center",
    },
    {
      title: "ค่าเช่า (THB)",
      dataIndex: "rent",
      key: "rent",
      align: "right",
    },
    {
      title: "ค่าน้ำ (THB)",
      dataIndex: "water",
      key: "water",
      align: "right",
    },
    {
      title: "ค่าไฟ (THB)",
      dataIndex: "electricity",
      key: "electricity",
      align: "right",
    },
    {
      title: "อื่นๆ (THB)",
      dataIndex: "serviceFee",
      key: "serviceFee",
      align: "right",
    },
    {
      title: "ยอดรวม (THB)",
      dataIndex: "total",
      key: "total",
      align: "right",
    },
    {
      title: "สถานะ",
      dataIndex: "status",
      key: "status",
      align: "center",
      render: (status: string) =>
        status === "paid" ? <Tag color="green">ชำระแล้ว</Tag> : <Tag color="red">ยังไม่ได้ชำระ</Tag>,
    },
    {
      title: "การกระทำ",
      key: "action",
      align: "center",
      render: (_, record) => (
        <Row gutter={8} justify="center">
          <Col>
            <Button
              icon={<PaperClipOutlined />}
              onClick={() => handleViewPDF(record.filePath)}
              disabled={!record.filePath}
            >
              ดู PDF
            </Button>
          </Col>
          <Col>
            <Button
              icon={<DownloadOutlined />}
              onClick={() => handleDownload(record.filePath, `${record.month}_bill.pdf`, record.id)}
              disabled={!record.filePath}
            >
              ดาวน์โหลด PDF
            </Button>
          </Col>
          <Col>
            <Button
              type="primary"
              icon={<CreditCardOutlined />}
              onClick={() => handlePayment(record.id)}
            >
              ชำระเงิน
            </Button>
          </Col>
        </Row>
      ),
    },
  ];

  const handleViewPDF = (filePath: string | null) => {
    if (!filePath) {
      notification.warning({
        message: "ไม่มีไฟล์ PDF",
        description: "ไม่พบไฟล์ PDF สำหรับบิลนี้",
      });
      return;
    }
    const fullUrl = `${apiUrl}/${filePath}`;
    window.open(fullUrl, "_blank");
  };

  const handleDownload = async (filePath: string | null, pdfName: string, billingId: number) => {
    if (!filePath) return;
    const response = await fetch(`${apiUrl}/${filePath}`);
    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = pdfName;
    a.click();
    URL.revokeObjectURL(url);
    await SavePDFLog({ BillingID: billingId, PDFStatusID: 1, MemberID: memberId || 0 });
  };

  const handlePayment = (id: number) => {
    window.location.href = `/payment/${id}`;
  };

  return (
    <div
      style={{
        width: "100%",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#f0f2f5",
        padding: "20px",
      }}
    >
      <Card
        title={<h2 style={{ textAlign: "center", color: "#40a9ff" }}>บิลค่าใช้จ่ายของฉัน</h2>}
        style={{
          backgroundColor: "#fff",
          width: "90%",
          maxWidth: "1200px",
          boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
          padding: "20px",
        }}
      >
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
          <p style={{ textAlign: "center", color: "gray" }}>ไม่มีบิลค่าใช้จ่ายในขณะนี้</p>
        )}
      </Card>
    </div>
  );
};

export default MyBills;
