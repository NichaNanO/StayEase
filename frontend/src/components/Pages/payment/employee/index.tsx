import React, { useState, useEffect } from "react";
import { Table, Button, Modal, Image, Alert } from "antd";
import { GetAllPayments } from "../../../../services/https";
import styles from "./AdminCheckSlipPage.module.css";
import { ColumnsType } from "antd/es/table/InternalTable";
import axios from "axios";

const AdminCheckSlipPage: React.FC = () => {
  const [payments, setPayments] = useState<any[]>([]);
  const [selectedPayment, setSelectedPayment] = useState<any | null>(null);
  const [alert, setAlert] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const employeeID = localStorage.getItem("employeeId"); // ดึง employeeID จาก localStorage
  const employeeIDNumber = employeeID ? Number(employeeID) : 0; // ถ้า null ใช้ 0

  useEffect(() => {
    fetchPayments();
  }, []);

  const fetchPayments = async () => {
    try {
      const response = await GetAllPayments();
      console.log("API Response: ", response.data.data); // Debug
      setPayments(
        response.data.data.map((payment: any) => {
          return {
            id: payment.id,
            paymentDate: payment.paymentDate,
            amountPaid: payment.amountPaid,
            note: payment.note || "",
            slip: payment.slip || "",
            status: payment.status || "",
            BillingID: payment.billingID, // ตรวจสอบ BillingID
          };
        })
      );
    } catch (error) {
      console.error("Error fetching payments:", error);
      setPayments([]); // หากเกิดข้อผิดพลาด
    }
  };

  const handleUpdateStatus = async (status: string) => {
    if (!selectedPayment) {
      setAlert({ type: "error", message: "กรุณาเลือกการชำระเงิน" });
      return;
    }

    const paymentStatus = status === "paid" ? 2 : status === "reject" ? 3 : 0; // กำหนดสถานะ

    if (!selectedPayment.BillingID) {
      setAlert({ type: "error", message: "ไม่พบ Billing ID" });
      return;
    }

    try {
      const response = await axios.put(
        `https://api.stay-ease.online/payment/${selectedPayment.BillingID}/updateStatus`,
        {
          BillStatusID: paymentStatus,
          employeeID: employeeIDNumber,
        }
      );
    
      console.log("API Response: ", response.data);
    
      if (response.data.message === "Billing status updated successfully") {
        setAlert({ type: "success", message: "อัปเดตสถานะสำเร็จ" });
        fetchPayments(); // โหลดข้อมูลใหม่
        setSelectedPayment(null); // ปิด modal
      } else {
        setAlert({ type: "error", message: "การอัปเดตสถานะล้มเหลว" });
      }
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
      render: (slip: string) =>
        slip ? (
          <Image width={200} src={`https://api.stay-ease.online/${slip.replace(/\\/g, "/")}`} alt="Payment Slip" />
        ) : (
          "ไม่มีสลิป"
        ),
    },
    { title: "สถานะ", dataIndex: "status", key: "status" },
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
      <Table dataSource={payments} columns={columns} rowKey="id" />
      <Modal
        visible={!!selectedPayment}
        title="ตรวจสอบสลิปการชำระเงิน"
        onCancel={() => setSelectedPayment(null)}
        footer={null}
      >
        {selectedPayment && (
          <>
            <p>หมายเลขการชำระ: {selectedPayment.id}</p>
            <p>ยอดชำระ: {selectedPayment.amountPaid} บาท</p>
            <p>
              วันที่ชำระเงิน:{" "}
              {new Date(selectedPayment.paymentDate).toLocaleDateString("th-TH", {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
              })}
            </p>
            <p>หมายเลขบิล: {selectedPayment.BillingID}</p>
            <Image width={200} src={`https://api.stay-ease.online/${selectedPayment.slip.replace(/\\/g, "/")}`} />
            <Button type="primary" 
            style={{ marginRight: "8px" }} // เพิ่มระยะห่างด้านขวา
            onClick={() => handleUpdateStatus("paid")}>
              ชำระเสร็จสิ้น
            </Button>
            <Button danger onClick={() => handleUpdateStatus("reject")}>
              ปฏิเสธการชำระ
            </Button>
          </>
        )}
      </Modal>
      {alert && <Alert type={alert.type} message={alert.message} closable />}
    </div>
  );
};

export default AdminCheckSlipPage;
