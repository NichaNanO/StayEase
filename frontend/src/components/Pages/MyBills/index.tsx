import React, { useEffect, useState } from "react";
import { Table, Button, Card, Row, Col, Tag, notification, Spin } from "antd";
import { DownloadOutlined, CreditCardOutlined , PaperClipOutlined} from "@ant-design/icons";
import { GetBillByMemberID , GetGeneratedPDFByBillingID , SavePDFLog } from "../../services/https/index.tsx";
import { useNavigate } from "react-router-dom";


const MyBills: React.FC = () => {
  const apiUrl = "http://localhost:8000";
  console.log("API URL:", apiUrl);


  const [bills, setBills] = useState<any[]>([]); 
  const [loading, setLoading] = useState(true); 
  const [memberId] = useState<number | null>(1); 

  const navigate = useNavigate();

  const fetchBills = async () => {
    if (!memberId) return;
  
    try {
      setLoading(true);
      console.log("Fetching bills for Member ID:", memberId);
  
      const response = await GetBillByMemberID(memberId);
      console.log("API Response:", response);
  
      if (!Array.isArray(response)) {
        console.error("Response is not in array format");
        setBills([]);
        return;
      }
  
      
      const billsWithPDF = await Promise.all(
        response.map(async (bill: any) => {
          try {
            const pdfResponse = await GetGeneratedPDFByBillingID(bill.ID);
            const filePath = pdfResponse.length > 0 
              ? pdfResponse[0].FilePath // ใช้ FilePath ตรง ๆ จาก backend
              : null;
      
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
              filePath: filePath, 
            };
          } catch (error) {
            console.error("Error fetching PDF for bill:", bill.ID, error);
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
              filePath: null,
            };
          }
        })
      );
      
      
      
  
      console.log("Transformed Data with PDFPath:", billsWithPDF);
      setBills(billsWithPDF);
    } catch (error) {
      console.error("Error fetching bills:", error);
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

  const handleViewPDF = (filePath: string | null) => {
    if (!filePath) {
      notification.warning({
        message: "ไม่มีไฟล์ PDF",
        description: "ไม่พบไฟล์ PDF สำหรับบิลนี้",
      });
      return;
    }
  
    const fullUrl = `${apiUrl}/${filePath}`; 
    console.log("Full URL:", fullUrl);
  
    try {
      window.open(fullUrl, "_blank"); 
    } catch (error) {
      console.error("Error viewing PDF:", error);
      notification.error({
        message: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถแสดงไฟล์ PDF ได้",
      });
    }
  };


  const handleDownload = async (filePath: string | null, pdfName: string | null, billingId: number) => {
    if (!filePath) {
      notification.warning({
        message: "ไม่มีไฟล์ PDF",
        description: "ไม่พบไฟล์ PDF สำหรับบิลนี้",
      });
      return;
    }
  
    const fullUrl = `${apiUrl}/${filePath}`;
    console.log("Downloading from URL:", fullUrl);
  
    const fileName = pdfName || "bill.pdf";
  
    try {
      const response = await fetch(fullUrl);
      if (!response.ok) {
        throw new Error("Failed to fetch file");
      }
  
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
  
      // บันทึก log สำหรับการดาวน์โหลดสำเร็จ
      const logData = {
        BillingID: billingId,
        PDFStatusID: 1, // success
        MemberID: memberId || 0,
      };
  
      const logResponse = await SavePDFLog(logData);
      if (logResponse.success) {
        console.log("Log saved successfully");
      } else {
        console.warn("Failed to save log:", logResponse.message);
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Unknown error";
  
      console.error("Error downloading PDF:", errorMessage);
  
      // บันทึก log สำหรับการดาวน์โหลดที่ล้มเหลว
      const logData = {
        BillingID: billingId,
        PDFStatusID: 2, // failure
        ErrorMessage: errorMessage,
        MemberID: memberId || 0,
      };
  
      await SavePDFLog(logData);
  
      notification.error({
        message: "เกิดข้อผิดพลาด",
        description: "ไม่สามารถดาวน์โหลดไฟล์ PDF ได้",
      });
    }
  };
  
  
  

  const columns = [
    {
      title: "เดือน",
      dataIndex: "month",
      key: "month",
    },
    {
      title: "ค่าเช่า (THB)",
      dataIndex: "rent",
      key: "rent",
    },
    {
      title: "ค่าน้ำ (THB)",
      dataIndex: "water",
      key: "water",
    },
    {
      title: "ค่าไฟ (THB)",
      dataIndex: "electricity",
      key: "electricity",
    },
    {
      title: "ค่าส่วนกลาง (THB)",
      dataIndex: "serviceFee",
      key: "serviceFee",
    },
    {
      title: "ยอดรวม (THB)",
      dataIndex: "total",
      key: "total",
    },
    {
      title: "สถานะ",
      dataIndex: "status",
      key: "status",
      render: (status: string) =>
        status === "paid" ? (
          <Tag color="green">ชำระแล้ว</Tag>
        ) : (
          <Tag color="red">ยังไม่ได้ชำระ</Tag>
        ),
    },
    {
      title: "การกระทำ",
      key: "action",
      render: (_, record) => (
        <Row gutter={16}>
          <Col>
            <Button
              icon={<PaperClipOutlined />}
              onClick={() => handleViewPDF(record.filePath)} // ฟังก์ชันดู PDF
              disabled={!record.filePath}
            >
              ดู PDF
            </Button>
          </Col>
          <Col>
            <Button
              icon={<DownloadOutlined />}
              onClick={() =>
                handleDownload(record.filePath, `${record.month}_bill.pdf`, record.id) // ส่ง record.id ไปด้วย
              }
              disabled={!record.filePath}
            >
              ดาวน์โหลด PDF
            </Button>
          </Col>
          <Col>
            <Button
              type="primary"
              icon={<CreditCardOutlined />}
              onClick={() => window.location.href = `/payment/${record.id}`} // เปลี่ยนหน้าไปยังหน้าชำระเงิน
            >
              ชำระเงิน
            </Button>
          </Col>
        </Row>
      ),
    }
    
    
  ];
  

  

  // ฟังก์ชันนำทางไปยังหน้าชำระเงิน
  const handlePayment = (id: number) => {
    navigate(`/payment/${id}`);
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
              title={<h2 style={{ textAlign: "center", color: "#40a9ff" }}>บิลค่าใช้จ่ายของฉัน</h2>}
              style={{
                backgroundColor: "#ffffff",
                width: "200%",
                maxWidth: "1400px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
                padding: "50px",
                margin: "50px",
              }}
        >
        {loading ? (
          <Spin tip="กำลังโหลดบิล..." />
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
    </div>
  );
};

export default MyBills;
