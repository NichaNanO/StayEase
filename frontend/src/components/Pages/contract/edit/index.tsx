import { useEffect, useState, useRef } from "react";
import { Form, Button, DatePicker, Select, Upload, message, UploadFile, UploadProps, Modal } from "antd";
import {  PlusOutlined } from "@ant-design/icons";
import SignatureCanvas from "react-signature-canvas";
import dayjs from "dayjs";
import { useNavigate, useParams } from "react-router-dom";
import {  GetRooms, GetContractTypes, GetMembers, UpdateContract } from "../../../../services/https";
import { ContractInterface } from "../../../../interfaces/IContract";
import { ContractTypeInterface } from "../../../../interfaces/IContractType";
import axios from "axios";
import ImgCrop from "antd-img-crop"; // Import ImgCrop for cropping
import "./EditContract.css";

const EditContract: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [form] = Form.useForm();
  const sigCanvas = useRef<SignatureCanvas>(null);
  const [rooms, setRooms] = useState([]);
  const [contractTypes, setContractTypes] = useState<ContractTypeInterface[]>([]);
  const [employeeId, setEmployeeId] = useState<number | null>(null);
  const [members, setMembers] = useState<{ value: number; label: string }[]>([]);
  const [_ontractData, setContractData] = useState<ContractInterface | null>(null);
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [_imageUrl, setImageUrl] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate();
  const apiUrl = "https://api.stay-ease.online";
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");
  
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
    setPreviewImage(file.url || file.preview as string);
    setPreviewVisible(true);
    setPreviewTitle(file.name || file.url!.substring(file.url!.lastIndexOf("/") + 1));
  };

  const token = localStorage.getItem("token");
  const type = localStorage.getItem("token_type") || "Bearer";
  void type ;
  const requestOptions = {
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
  };

  const fetchContractById = async (id: string) => {
    try {
      const res = await axios
        .get(`${apiUrl}/contract/${id}`, requestOptions)
        .then((response) => response)
        .catch((error) => error.response);

      if (res && res.status === 200) {
        const contract = res.data;
        setContractData(contract);
        form.setFieldsValue({
          member_id: contract.member_id,
          contractTypesID: contract.contract_type_id,
          roomId: contract.room_id,
          StartDate: dayjs(contract.StartDate),
          EndDate: dayjs(contract.EndDate),
        });
        setFileList(
          contract.ImageURL
            ? [{ uid: "-1", name: "image.jpg", status: "done", url: contract.ImageURL }]
            : []
        );

        if (contract.Signature) {
          sigCanvas.current?.fromDataURL(contract.Signature);
        }
      } else {
        messageApi.error("ไม่พบข้อมูลสัญญาที่คุณต้องการแก้ไข");
      }
    } catch (error) {
      messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูลสัญญา");
      console.error("Error occurred:", error);
    }
  };

  const fetchInitialData = async () => {
    try {
      const [roomsRes, contractTypesRes, membersRes] = await Promise.all([
        GetRooms(),
        GetContractTypes(),
        GetMembers(),
      ]);

      if (roomsRes.status === 200) setRooms(roomsRes.data);
      if (contractTypesRes.status === 200) setContractTypes(contractTypesRes.data);
      if (membersRes.status === 200) setMembers(membersRes.data);
    } catch (error) {
      messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูลเริ่มต้น");
    }
  };

  useEffect(() => {
    console.log("Contract ID:", id); // สำหรับดีบัก
    if (!id) {
      messageApi.error("ไม่พบ ID ของสัญญาที่ต้องการแก้ไข");
      navigate("/contract");
      return;
    }

    // ดึง employeeId จาก localStorage
    const storedEmployeeId = localStorage.getItem("employeeID");
    if (storedEmployeeId) {
      setEmployeeId(Number(storedEmployeeId));
    } else {
      messageApi.error("ไม่พบ employee ID ในระบบ โปรดเข้าสู่ระบบใหม่");
    }

    fetchInitialData();
    fetchContractById(id);
  }, [id]);

  const handleImageUpload = async (file: UploadFile) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      setFileList([
        {
          uid: file.uid, // ต้องการ UID ไม่ซ้ำ
          name: file.name,
          status: "done",
          url: reader.result as string, // ใช้ Base64 เป็น URL
        },
      ]);
      setImageUrl(reader.result as string); // ตั้งค่า imageUrl
    };
    reader.readAsDataURL(file.originFileObj as Blob); // อ่านไฟล์จาก originFileObj
    return false; // ปิดการอัปโหลดโดยตรง
  };
  

  // const handlePreview = async (file: UploadFile) => {
  //   if (!file.url && !file.preview) {
  //     file.preview = await new Promise((resolve) => {
  //       const reader = new FileReader();
  //       reader.readAsDataURL(file.originFileObj as Blob);
  //       reader.onload = () => resolve(reader.result as string);
  //     });
  //   }
  //   const imgWindow = window.open(file.url || (file.preview as string));
  //   if (imgWindow) imgWindow.document.write(`<img src="${file.url || file.preview}" style="width: 100%;" />`);
  // };

  const onFinish = async (values: any) => {
    setIsSubmitting(true);
    try {
      const startDate = values.StartDate ? dayjs(values.StartDate).format("YYYY-MM-DD") : null;
      const endDate = startDate
        ? dayjs(startDate).add(
            contractTypes.find((type) => type.contract_type_id === values.contractTypesID)?.DurationMonths || 0,
            "month"
          ).format("YYYY-MM-DD")
        : null;

      const signature = sigCanvas.current?.toDataURL();

      const formData = {
        StartDate: startDate,                  // start_date
        EndDate: endDate,                      // end_date
        member_id: values.member_id,            // member_id
        employee_id: employeeId,                // employee_id
        room_id: values.roomId,                 // room_id
        contract_type_id: values.contractTypesID, // contract_type_id
        status_id: values.status_id,                           // status_id (กำหนดให้เป็น 0 ตามที่ต้องการ)
        ImageURL: fileList[0]?.thumbUrl || null,
        Signature: signature,     
        room: values.roomId,
      };

        console.log("Form Data: ", formData); // ตรวจสอบข้อมูลที่ส่งไป
      const res = await UpdateContract(id as string, formData);
      if (res.status === 200) {
        message.success("อัปเดตข้อมูลสำเร็จ!");
        navigate("/contracts");
      } else {
        throw new Error("การอัปเดตข้อมูลล้มเหลว");
      }
    } catch (error: any) {
      messageApi.error(error.message || "เกิดข้อผิดพลาด กรุณาลองอีกครั้ง");
    } finally {
      setIsSubmitting(false);
    }
  };

  function clearSignature(_event: React.MouseEvent<HTMLElement>): void {
    // Implementation of the function
    console.log("Signature cleared!");
  }

  return (
    <div className="edit-contract-container">
      {contextHolder}
      <Form
        form={form}
        layout="vertical"
        style={{ maxWidth: "700px", margin: "0 auto" }}
        onFinish={onFinish}
      >
        <h3>แก้ไขข้อมูลสัญญา</h3>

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
            filterOption={(input, option) =>
              (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
            }
          />
        </Form.Item>

        <Form.Item label="ประเภทสัญญาเช่า" name="contractTypesID" rules={[{ required: true }]}>
          <Select
            placeholder="กรุณาเลือกประเภทสัญญาเช่า"
            options={contractTypes.map((type) => ({
              value: type.contract_type_id,
              label: type.contract_name,
            }))}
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
        <ImgCrop rotationSlider>
                  <Upload
                    fileList={fileList}
                    beforeUpload={handleImageUpload}
                    onChange={onChange}
                    onPreview={onPreview}
                    maxCount={1}
                    multiple={false}
                    listType="picture-card"
                  >
                    <div>
                      <PlusOutlined />
                      <div style={{ marginTop: 8 }}>อัพโหลด</div>
                    </div>
                  </Upload>
                </ImgCrop>
        </Form.Item>

        <div>
          <h3>ลายเซ็น</h3>
          <SignatureCanvas
            ref={sigCanvas}
            backgroundColor="white"
            penColor="black"
            canvasProps={{ width: 500, height: 200, className: "signature-canvas" }}
          />
          <Button onClick={clearSignature} style={{ marginTop: "10px" }}>
            ล้างลายเซ็น
          </Button>
        </div>

        <div style={{ marginTop: "20px" }}>
          <Button type="primary" htmlType="submit" loading={isSubmitting}>
            อัปเดตข้อมูล
          </Button>
          <Button style={{ marginLeft: "10px" }} onClick={() => form.resetFields()}>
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
      {/* Modal for previewing images */}
      <Modal
        visible={previewVisible}
        title={previewTitle}
        footer={null}
        onCancel={() => setPreviewVisible(false)}
      >
        <img alt="profile" style={{ width: "100%" }} src={previewImage} />
      </Modal>
    </div>

  );
};

export default EditContract;
