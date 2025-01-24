import React, { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Upload, Button, Alert, notification } from "antd";
import {  PlusOutlined } from "@ant-design/icons";
import PromptPayQRCode from "../../../../components/third-party/PromptPayQRCode.tsx";
import axios from "axios";
import styles from "./PaymentPage.module.css";
import ImgCrop from "antd-img-crop";
import {  UploadChangeParam, UploadFile } from "antd/es/upload";

const PaymentPage: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { billID } = location.state || {};
  const memberID = localStorage.getItem("memberID");

  if (!billID || !memberID) {
    console.error("ไม่พบ billID หรือ memberID:", { billID, memberID });
    notification.error({
      message: "เกิดข้อผิดพลาด",
      description: "ไม่พบข้อมูลบิลหรือสมาชิก",
    });
    navigate("/mybills");
    return null;
  }

  const [billDetails, setBillDetails] = useState<any>(null);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [alert, setAlert] = useState<{ type: "success" | "error"; message: string } | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchBillDetails = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("token");
        const tokenType = localStorage.getItem("token_type") || "Bearer";

        if (!token) {
          throw new Error("ไม่พบ Token โปรดเข้าสู่ระบบใหม่");
        }

        const response = await axios.get(`https://api.stay-ease.online/payment/create/${billID}`, {
          headers: {
            Authorization: `${tokenType} ${token}`,
            Accept: "application/json",
          },
        });

        if (response.status === 200 && response.data) {
          setBillDetails(response.data.data);
        } else {
          throw new Error("ไม่พบข้อมูลบิลใน response");
        }
      } catch (error) {
        console.error("Error fetching bill details:", error);
        notification.error({
          message: "เกิดข้อผิดพลาด",
          description: "ไม่สามารถโหลดข้อมูลบิลได้",
        });
        navigate("/mybills");
      } finally {
        setLoading(false);
      }
    };

    fetchBillDetails();
  }, [billID, navigate]);

  const handleFileChange = (info: UploadChangeParam) => {
    let newFileList = [...info.fileList];
    
    // Limit to 1 file
    newFileList = newFileList.slice(-1);
    
    // Validate file type and size
    newFileList = newFileList.map(file => {
      if (file.type && !['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
        notification.error({
          message: "รูปแบบไฟล์ไม่ถูกต้อง",
          description: "กรุณาอัปโหลดไฟล์ JPG, JPEG หรือ PNG เท่านั้น"
        });
        return { ...file, status: 'error' };
      }
      
      // Max file size 5MB
      if (file.size && file.size / 1024 / 1024 > 5) {
        notification.error({
          message: "ขนาดไฟล์ใหญ่เกินไป",
          description: "กรุณาอัปโหลดไฟล์ขนาดไม่เกิน 5MB"
        });
        return { ...file, status: 'error' };
      }
      
      return file;
    });

    setFileList(newFileList);
  };

  const handlePaymentSubmit = async () => {
    const file = fileList[0]?.originFileObj;
    
    if (!file) {
      setAlert({ type: "error", message: "กรุณาอัปโหลดสลิปก่อนยืนยันชำระเงิน" });
      return;
    }
  
    try {
      const token = localStorage.getItem("token");
      const tokenType = localStorage.getItem("token_type") || "Bearer";
  
      if (!token) {
        throw new Error("ไม่พบ Token โปรดเข้าสู่ระบบใหม่");
      }
  
      // Generate custom filename
      const fileExtension = file.name.split('.').pop();
      const customFileName = `slip_${billID}.${fileExtension}`;
  
      // Create a new File object with the custom name
      const customFile = new File([file], customFileName, { type: file.type });
  
      const formData = new FormData();
      formData.append("bill_id", billID);
      formData.append("member_id", memberID);
      formData.append("amount", billDetails.total);
      formData.append("payment_slip", customFile);
  
      const response = await axios.post(
        `https://api.stay-ease.online/payment/create/${billID}`,
        formData,
        {
          headers: {
            Authorization: `${tokenType} ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
  
      if (response.status === 201) {
        setAlert({ type: "success", message: "อัปโหลดสลิปสำเร็จ!" });
        setTimeout(() => navigate("/mybills"), 2000);
      } else {
        throw new Error("การอัปโหลดล้มเหลว");
      }
    } catch (error: any) {
      console.error("Error during payment submission:", error);
      setAlert({ type: "error", message: error.response?.data?.error || "เกิดข้อผิดพลาดในการอัปโหลดสลิป"});
    }
  };
  
  return (
    <div className={styles.container}>
      <h1 className={styles.header}>ชำระเงิน</h1>

      {loading ? (
        <p>กำลังโหลดข้อมูลบิล...</p>
      ) : billDetails ? (
        <div className={styles.billDetails}>
          <p>หมายเลขบิล: {billDetails.id}</p>
          <p>ยอดชำระทั้งหมด: {billDetails.total} บาท</p>
        </div>
      ) : (
        <p>ไม่พบข้อมูลบิล</p>
      )}

      <div className={styles.qrCode}>
        {billDetails && billDetails.total > 0 && (
          <>
            <PromptPayQRCode phoneNumber="0973271842" amount={billDetails.total} />
            <p>สแกน QR Code เพื่อชำระเงิน</p>
          </>
        )}
      </div>

      <div className={styles.uploadSection}>
        <ImgCrop rotationSlider>
          <Upload
            listType="picture-card"
            fileList={fileList}
            onChange={handleFileChange}
            beforeUpload={() => false} // Prevent default upload
            maxCount={1}
            accept=".jpg,.jpeg,.png"
            onPreview={async (file) => {
              if (!file.url && !file.preview) {
                file.preview = await new Promise((resolve) => {
                  const reader = new FileReader();
                  reader.readAsDataURL(file.originFileObj as Blob);
                  reader.onload = () => resolve(reader.result as string);
                });
              }
              const imgWindow = window.open(file.url || file.preview);
              imgWindow?.document.write(`<img src="${file.url || file.preview}" style="max-width: 100%;"/>`);
            }}
          >
            {fileList.length === 0 && (
              <div>
                <PlusOutlined />
                <div style={{ marginTop: 8 ,textAlign: 'center' }}>อัปโหลด</div>
              </div>
            )}
          </Upload>
        </ImgCrop>
      </div>

      <Button
        className="submitButton"
        type="primary"
        onClick={handlePaymentSubmit}
      >
        ยืนยันชำระเงิน
      </Button>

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

export default PaymentPage;