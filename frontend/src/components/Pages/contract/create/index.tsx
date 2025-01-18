import React, { useEffect, useState, useRef } from "react";
import { Form, Input, Button, DatePicker, Select, Upload, message, UploadFile, Modal, UploadProps } from "antd";
import { UploadOutlined, PlusOutlined } from "@ant-design/icons";
import SignatureCanvas from "react-signature-canvas";
import dayjs from "dayjs";
import { GetRooms, GetContractTypes, GetMembers } from "../../../../services/https";
import axios from "axios";
import { ContractTypeInterface } from "../../../../interfaces/IContractType";
import ImgCrop from "antd-img-crop";
import { RoomTypeInterface } from "../../../../interfaces/RoomType";
import { useNavigate } from "react-router-dom";
import "./CreateContract.css";

const CreateContract: React.FC = () => {
  const [form] = Form.useForm();
  const sigCanvas = useRef<SignatureCanvas>(null);
  const navigate = useNavigate();

  const [rooms, setRooms] = useState<RoomTypeInterface[]>([]);
  const [contractTypes, setContractTypes] = useState<ContractTypeInterface[]>([]);
  const [members, setMembers] = useState<{ value: number; label: string }[]>([]);
  const [employeeId, setEmployeeId] = useState<number | null>(null);
  const [securityDeposit, setSecurityDeposit] = useState<number>(0);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fileList, setFileList] = useState<UploadFile[]>([]);

  const [messageApi, contextHolder] = message.useMessage();
  const apiUrl = "http://localhost:8000";

  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const onChange: UploadProps["onChange"] = ({ fileList: newFileList }) => {
    setFileList(newFileList);
  };

  const onPreview = async (file: UploadFile) => {
    if (!file.url && !file.preview) {
      file.preview = await new Promise((resolve) => {
        const reader = new FileReader();
        reader.readAsDataURL(file.originFileObj as Blob);
        reader.onload = () => resolve(reader.result as string);
      });
    }
    setPreviewImage(file.url || (file.preview as string));
    setPreviewVisible(true);
    setPreviewTitle(file.name || file.url!.substring(file.url!.lastIndexOf("/") + 1));
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [roomsRes, contractTypesRes, membersRes] = await Promise.all([
          GetRooms(),
          GetContractTypes(),
          GetMembers(),
        ]);

        if (roomsRes.status === 200) setRooms(roomsRes.data);
        if (contractTypesRes.status === 200) setContractTypes(contractTypesRes.data);
        if (membersRes.status === 200) setMembers(membersRes.data);

        const storedEmployeeId = localStorage.getItem("employeeID");
        if (storedEmployeeId) {
          setEmployeeId(Number(storedEmployeeId));
        } else {
          messageApi.error("ไม่พบ employee ID ในระบบ โปรดเข้าสู่ระบบใหม่");
        }
      } catch (error) {
        messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูล");
      }
    };

    fetchData();
  }, []);

  const calculateEndDate = (startDate: string, contractTypeId: number) => {
    const contractType = contractTypes.find(
      (type) => type.contract_type_id === contractTypeId
    );
    if (!contractType || typeof contractType.DurationMonths === "undefined") {
      throw new Error("ไม่พบประเภทสัญญาเช่าหรือข้อมูลระยะเวลา");
    }
    return dayjs(startDate).add(contractType.DurationMonths, "month").format("YYYY-MM-DD");
  };

  const clearSignature = () => {
    sigCanvas.current?.clear();
  };

  const onFinish = async (values: any) => {
    setIsSubmitting(true);
    try {
      const StartDate = values.StartDate
        ? dayjs(values.StartDate).format("YYYY-MM-DD")
        : null;
      if (!StartDate) {
        message.error("กรุณาเลือกวันที่เข้าพัก");
        setIsSubmitting(false);
        return;
      }
      if (fileList.length === 0) {
        message.error("กรุณาใส่เอกสาร");
        setIsSubmitting(false);
        return;
      }

      const endDate = calculateEndDate(StartDate, values.contractTypesID);
      const signature = sigCanvas.current?.toDataURL();

      const formData = {
        StartDate: StartDate,
        EndDate: endDate,
        member_id: values.member_id,
        employee_id: employeeId,
        room_id: values.roomId,
        contract_type_id: values.contractTypesID,
        status_id: 1,
        ImageURL: fileList[0]?.thumbUrl || null,
        Signature: signature,
      };

      const token = localStorage.getItem("token");
      const type = localStorage.getItem("token_type") || "Bearer";

      if (!token) {
        message.error("โปรดเข้าสู่ระบบก่อน");
        setIsSubmitting(false);
        return;
      }

      // ส่งข้อมูลการสร้างสัญญา
      const response = await axios.post(`${apiUrl}/contract`, formData, {
        headers: {
          Authorization: `${type} ${token}`,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      if (response.status === 201) {
        // ดึง PDF URL จาก response
        setPdfUrl(response.data.pdf_url);

        // อัปเดตสถานะห้อง
        const updateRoomResponse = await axios.put(
          `${apiUrl}/room/${values.roomId}`,
          { RoomTypeID: 2 }, // เปลี่ยนประเภทห้อง
          {
            headers: {
              Authorization: `${type} ${token}`,
              "Content-Type": "application/json",
              Accept: "application/json",
            },
          }
        );

        if (updateRoomResponse.status === 200) {
          message.success("ทำสัญญาเช่าเสร็จสิ้น");
          form.resetFields();
          clearSignature();
          setImageUrl(null);

          // กลับไปยังหน้ารายการสัญญา
          // if (pdfUrl) {
          //   window.open(pdfUrl, "_blank");
          // } else {
          //   message.error("ไม่พบ URL ของ PDF");
          // }
          setTimeout(() => {
            navigate("/contracts");
          }, 2000);
        } else {
          message.error("การอัปเดตห้องล้มเหลว");
        }
      } else {
        throw new Error("ไม่สามารถทำสัญญาเช่าได้");
      }
    } catch (error: any) {
      message.error(error.message || "เกิดข้อผิดพลาด กรุณาลองอีกครั้ง");
    } finally {
      setIsSubmitting(false);
    }
  };


  return (
    <div className="create-contract-container">
      {contextHolder}
      <Form form={form} layout="vertical" style={{ maxWidth: "700px", margin: "0 auto" }} onFinish={onFinish}>
        <h3 style={{ fontSize: "28px", fontWeight: "600", color: "#2C3E50", marginBottom: "20px" }}>ส่วนที่ 1: ข้อมูลส่วนตัว</h3>

        <Form.Item label="ชื่อ-สกุล / Full Name" name="member_id" rules={[{ required: true }]}>
          <Select
            showSearch
            placeholder="ค้นหาชื่อหรือหมายเลขสมาชิก"
            optionFilterProp="label"
            options={members.map((member: any) => ({
              value: member.ID,
              label: `${member.FirstName} ${member.LastName} (${member.ID})`,
            }))}
            style={{ width: "100%" }}
            filterOption={(input, option) => (option?.label ?? "").toLowerCase().includes(input.toLowerCase())}
          />
        </Form.Item>

        <Form.Item label="ประเภทสัญญาเช่า" name="contractTypesID" rules={[{ required: true }]}>
          <Select
            placeholder="กรุณาเลือกประเภทสัญญาเช่า"
            options={contractTypes.map((type) => ({
              value: type.contract_type_id,
              label: type.contract_name,
            }))}
            onChange={(value) => {
              const selectedType = contractTypes.find((type) => type.contract_type_id === value);
              setSecurityDeposit(selectedType?.monthlyRent || 0);
            }}
          />
        </Form.Item>

        <Form.Item label="ห้องพัก" name="roomId" rules={[{ required: true }]}>
          <Select
            placeholder="เลือกห้องพัก"
            options={rooms
              .filter((room: any) => room.RoomTypeID === 1) // กรองเฉพาะห้องที่มี room_type_id = 1
              .map((room: any) => ({
                value: room.ID,
                label: room.RoomName,
              }))}
          />
        </Form.Item>

        <Form.Item label="วันเข้าพัก" name="StartDate" rules={[{ required: true }]}>
          <DatePicker style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item label="อัปโหลดรูปภาพบัตรประชาชน" name="image">
          <ImgCrop rotationSlider aspect={16 / 9}>
            <Upload
              fileList={fileList}
              onChange={({ fileList: newFileList }) => setFileList(newFileList)}
              beforeUpload={(file) => {
                const isImage = file.type.startsWith("image/");
                if (!isImage) {
                  message.error("กรุณาอัปโหลดไฟล์รูปภาพเท่านั้น");
                  return Upload.LIST_IGNORE;
                }
                return false;
              }}
              onPreview={onPreview}
              listType="picture-card"
              maxCount={1}
            >
              {fileList.length >= 1 ? null : (
                <div>
                  <PlusOutlined />
                  <div style={{ marginTop: 8 }}>อัพโหลด</div>
                </div>
              )}
            </Upload>
          </ImgCrop>
        </Form.Item>

        <div>
          <h3 style={{ fontSize: "20px", fontWeight: "500", color: "#2C3E50" }}>ลายเซ็น</h3>
          <SignatureCanvas
            ref={sigCanvas}
            backgroundColor="white"
            penColor="black"
            canvasProps={{ width: 500, height: 200, className: "signature-canvas" }}
          />
          <Button onClick={clearSignature} style={{ marginTop: "10px", backgroundColor: "#e74c3c", color: "#fff" }}>
            ล้างลายเซ็น
          </Button>
        </div>

        <div style={{ marginTop: "20px", display: "flex", justifyContent: "space-between" }}>
          <Button type="primary" htmlType="submit" loading={isSubmitting} style={{ width: "32%", fontSize: "16px", fontWeight: "500" }}>
            บันทึกข้อมูล
          </Button>
          <Button style={{ width: "32%", fontSize: "16px", fontWeight: "500" }} onClick={() => form.resetFields()}>
            รีเซ็ตข้อมูล
          </Button>
          <Button
            style={{ width: "32%", fontSize: "16px", fontWeight: "500" }}
            onClick={() => navigate("/contracts")}
          >
            ย้อนกลับ
          </Button>
        </div>
      </Form> 

      <Modal
        visible={previewVisible}
        title={previewTitle}
        footer={null}
        onCancel={() => setPreviewVisible(false)}
      >
        <img alt="ตัวอย่างรูปภาพ" style={{ width: "100%" }} src={previewImage} />
      </Modal>
    </div>
  );
};

export default CreateContract;
