import React, { useState, useEffect } from "react";
import { Table, Button, Modal, Image, Select, Alert } from "antd";
import { GetAllPayments, UpdatePaymentStatus } from "../../../../services/https";
import styles from "./AdminCheckSlipPage.module.css";
import { ColumnsType } from "antd/es/table/InternalTable";

const AdminCheckSlipPage: React.FC = () => {
  const [payments, setPayments] = useState<any[]>([]); // ตั้งค่าเริ่มต้นเป็นอาร์เรย์ว่าง
  const [selectedPayment, setSelectedPayment] = useState<any | null>(null);
  const [status, setStatus] = useState<string>("pending"); // กำหนดสถานะเริ่มต้นเป็น "pending"
  const [alert, setAlert] = useState<{ type: "success" | "error"; message: string } | null>(null);

  useEffect(() => {
    fetchPayments();
  }, []);

  useEffect(() => {
    if (selectedPayment) {
      setStatus(selectedPayment.status || "pending");
    }
  }, [selectedPayment]);

  const fetchPayments = async () => {
    try {
      const response = await GetAllPayments();
      
      if (Array.isArray(response.data.data)) {
        const formattedPayments = response.data.data.map((payment: any) => ({
          id: payment.id,
          paymentDate: payment.paymentDate,
          amountPaid: payment.amountPaid,
          note: payment.note || "",
          slip: payment.slip || "",
          status: payment.status || "", // เพิ่มสถานะ
          BillingID: payment.BillingID,
        }));
        
        
        setPayments(formattedPayments);
      } else {
        console.error("Expected an array but received:", typeof response.data.data);
        setPayments([]); // ตั้งค่าว่างหากข้อมูลไม่ใช่ array
      }
    } catch (error) {
      console.error("Error fetching payments:", error);
      setPayments([]);
    }
  };

  // const handleStatusChange = (value: string) => {
  //   const statusMap: Record<string, number> = { approved: 2, rejected: 3, pending: 1 };  // mapping text to ID
  //   setStatus(statusMap[value] || 1);  // set the status to the corresponding ID
  // };

  const handleUpdateStatus = async () => {
    if (!selectedPayment || !status) {
      setAlert({ type: "error", message: "กรุณาเลือกสถานะก่อนยืนยัน" });
      return;
    }
  
    try {
      console.log(selectedPayment.BillingID)
      console.log(status)
      // ส่ง billingID และ status ไปที่ API
      await UpdatePaymentStatus(selectedPayment.BillingID, status);  // billingID ถูกส่งไปที่ API พร้อมกับ status
  
      // แจ้งเตือนสำเร็จและรีเฟรชข้อมูล
      setAlert({ type: "success", message: "อัปเดตสถานะสำเร็จ" });
      fetchPayments(); // รีเฟรชข้อมูลหลังจากอัปเดตสถานะ
      setSelectedPayment(null); // ปิด Modal
    } catch (error) {
      console.error("Error updating payment status:", error);
      setAlert({ type: "error", message: "เกิดข้อผิดพลาดในการอัปเดตสถานะ" });
    }
  };
  

  const columns: ColumnsType<any> = [
    { title: "หมายเลขบิล", dataIndex: "id", key: "id" },
    { title: "ยอดชำระ", dataIndex: "amountPaid", key: "amountPaid" },
    {
      title: "สลิปการชำระเงิน",
      dataIndex: "slip",
      key: "slip",
      render: (slip: string) => (
        slip ? <Image width={100} src={`https://api.stay-ease.online/slip/payment_slips/${slip.split('\\').pop()}`} /> : "ไม่มีสลิป"
      )
    },
    {
      title: "สถานะ",
      dataIndex: "status",
      key: "status",
    },
    {
      title: "การจัดการ",
      key: "action",
      render: (_: any, record: any) => (
        <Button onClick={() => setSelectedPayment(record)}>ตรวจสอบ</Button>
      ),
    },
  ];

  return (
    <div className={styles.adminPage}>
      <h1 className={styles.title}>ตรวจสอบการชำระเงิน</h1>
      <Table
        dataSource={Array.isArray(payments) ? payments : []} // ตรวจสอบว่า payments เป็นอาร์เรย์ก่อนส่งไปยัง Table
        columns={columns}
        rowKey="id"
      />

      <Modal
        visible={!!selectedPayment}
        title="ตรวจสอบสลิปการชำระเงิน"
        onCancel={() => setSelectedPayment(null)}
        footer={null}
      >
        {selectedPayment && (
          <div>
            <p>หมายเลขบิล: {selectedPayment?.id || "N/A"}</p>
            <p>ยอดชำระ: {selectedPayment?.amountPaid || "N/A"} บาท</p>
            <Image 
              width={200} 
              src={selectedPayment?.slip ? `http://localhost:8080/slip/payment_slips/${selectedPayment.slip.split('\\').pop()}` : ""} 
            />
            <p>สถานะปัจจุบัน: {selectedPayment?.status || "กำลังตรวจสอบ"}</p>
            <Select
              placeholder="เลือกสถานะ"
              // onChange={handleStatusChange}
              className={styles.statusSelect}
              // value={status === 2 ? "approved" : status === 3 ? "rejected" : "pending"} // map number back to text
            >
              <Select.Option value="approved">ชำระเสร็จสิ้น</Select.Option>
              <Select.Option value="rejected">ปฏิเสธการชำระ</Select.Option>
            </Select>
            <Button type="primary" onClick={handleUpdateStatus} className={styles.updateButton}>
              ยืนยันสถานะ
            </Button>
          </div>
        )}
      </Modal>

      {alert && (
        <Alert
          type={alert.type}
          message={alert.message}
          closable
          onClose={() => setAlert(null)}
          className={styles.alert}
        />
      )}
    </div>
  );
};

export default AdminCheckSlipPage;
