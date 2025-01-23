import { useEffect, useState } from "react";
import {
  Space,
  Button,
  Col,
  Row,
  Divider,
  Form,
  Input,
  InputNumber,
  Card,
  message,
  Select,
  Upload,
  Modal,
  DatePicker,
} from "antd";

import { PlusOutlined } from "@ant-design/icons";

import { ParcelInterface } from "../../../../interfaces/IParcel";
import { IdentifyStatusInterface } from "../../../../interfaces/IIdentifyStatus";
import { MemberInterface } from "../../../../interfaces/Member";
import { EmployeeInterface } from "../../../../interfaces/Employee";

import type { UploadFile, UploadProps } from "antd";
import {  CreateParcel, GetIdentifyStatus, GetMembers, GetEmployees  } from "../../../../services/https";

import { useNavigate, Link } from "react-router-dom";
import ImgCrop from "antd-img-crop";
import moment from 'moment';

//import dayjs from "dayjs";

function ParcelCreate() {
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const employeeID = localStorage.getItem("employeeID");


  const [identifyStatus, setIdentifyStatus] = useState<IdentifyStatusInterface[]>([]);
  const [members, setMembers] = useState<MemberInterface[]>([]);
  const [employees, setEmployees] = useState<EmployeeInterface[]>([]);

  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [previewVisible, setPreviewVisible] = useState(false);
  const [previewImage, setPreviewImage] = useState("");
  const [previewTitle, setPreviewTitle] = useState("");

  const [selectedIdentifyStatusID, setSelectedIdentifyStatusID] = useState<number | undefined>(undefined);


  const onChange: UploadProps["onChange"] = ({ fileList: newFileList }) => {
    setFileList(newFileList.slice(-1));
  };

  const handleIdentifyStatusChange = (value: number) => {
    setSelectedIdentifyStatusID(value);
  };
  const getmembers = async () => {
    try {
      const res = await GetMembers(); // Fetch data from the API

      if (res.status === 200) {
        setMembers(res.data); // Set the data from the API response
      } else {
        setMembers([]);
        messageApi.error(res.data.error || "ไม่สามารถดึงข้อมูลได้");
      }
    } catch (error) {
      setMembers([]);
      messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูล");
    }
  };

  const getEmployees = async () => {
    try {
      const res = await GetEmployees(); // Fetch data from the API

      if (res.status === 200) {
        setEmployees(res.data); // Set the data from the API response
      } else {
        setEmployees([]);
        messageApi.error(res.data.error || "ไม่สามารถดึงข้อมูลได้");
      }
    } catch (error) {
      setEmployees([]);
      messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูล");
    }
  };

  const getIdentifyStatus = async () => {
    try {
      const res = await GetIdentifyStatus(); // Fetch data from the API

      if (res.status === 200) {
        setIdentifyStatus(res.data); // Set the data from the API response
      } else {
        setIdentifyStatus([]);
        messageApi.error(res.data.error || "ไม่สามารถดึงข้อมูลได้");
      }
    } catch (error) {
      setIdentifyStatus([]);
      messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูล");
    }
  };

  useEffect(() => {
    getIdentifyStatus();
    getmembers();
    // ItemStatus();
    getEmployees();
  }, []);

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
  

  const onFinish = async (values: ParcelInterface) => {
     values.ParcelPicture = fileList[0]?.thumbUrl || "";
  
     values.EmployeeID = parseInt(employeeID || "", 10);
     //console.log("Parcel Datava:", values.EmployeeID);
     const res = await CreateParcel(values);
     //console.log("Parcel Data:", res.data);
    if (res.status === 201) {
      messageApi.open({
        type: "success",
        content: res.data.message,
      });
      setTimeout(() => {
        navigate("/parcel");
      }, 2000);
    } else {
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  return (
    <div>
      {contextHolder}
      <Card>
        <h1>เพิ่มข้อมูลพัสดุ</h1>
        <Divider />
        <Form
          name="basic"
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off" // Disable form-level autocomplete
          initialValues={{
            EmployeeID: parseInt(employeeID || "", 10), // ตั้งค่าเริ่มต้นให้ EmployeeID
          }}
        >
          <Row gutter={[16, 0]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={24}>
                <Form.Item
                  label="รูปพัสดุ"
                  name="ParcelPicture"
                  valuePropName="fileList"
                >
                  <ImgCrop rotationSlider
                  >
                    <Upload
                      action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
                      fileList={fileList}
                      id="Profile"
                      onChange={onChange}
                      maxCount={1}
                      multiple={false}
                      listType="picture-card"
                      onPreview={onPreview}
                    >
                      <div>
                        <PlusOutlined />
                        <div style={{ marginTop: 8 }}>อัพโหลด</div>
                      </div>
                    </Upload>
                  </ImgCrop>
                </Form.Item>
              </Col>

              <Col xs={24} sm={24} md={24} lg={24} xl={24}>
                <Form.Item
                  label="รายละเอียด"
                  name="Description" // Use a less predictable name attribute
                  rules={[{ required: true, message: "กรุณากรอกรายละเอียดพัสดุ!" }]}
                >
                  <Input
                    id="randomDescription" // Use a less predictable id attribute
                    type="text" // Generic input type
                    autoComplete="new-password" // A trick to prevent autofill
                    placeholder="กรุณากรอกรายละเอียด"
                  />
                </Form.Item>
              </Col>
              
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="วันที่พัสดุถึงหอพัก"
                  name="EmployeeReceivedDate"
                  rules={[
                    {
                      required: true,
                      message: "กรุณาเลือกวัน/เดือน/ปี ที่พัสดุถึงหอพัก !",
                    },
                  ]}
                >
                  <DatePicker 
                  placeholder="กรุณาระบุวันที่พัสดุถึงหอพัก"
                  id="randomEmployeeReceivedDate"
                  style={{ width: "100%" }} 
                  disabledDate={(current) => current && current > moment().endOf('day')}
                  />
                 
                </Form.Item>
              </Col>              
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="น้ำหนัก (Kg)"
                  name="Weight" // Use a less predictable name attribute
                  rules={[{ required: true, message: "กรุณากรอกน้ำหนัก!" }]}
                >
                  <InputNumber
                    placeholder="กรุณาระบุน้ำหนัก"
                    style={{ width: "20%" }}
                    id="randomWeight" // Use a less predictable id attribute
                    type="text" // Generic input type
                    autoComplete="new-password" // A trick to prevent autofill
                    onCopy={(e) => e.preventDefault()} // Prevent copy
                    onCut={(e) => e.preventDefault()} // Prevent cut
                    onPaste={(e) => e.preventDefault()} // Prevent paste
                    step={0.1} // กำหนดให้เพิ่ม/ลดทีละ 0.1
                    min={0} // กำหนดค่าต่ำสุด
                    max={1000} // กำหนดค่าสูงสุด
                    
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="ผู้บันทึกพัสดุ"
                  name="EmployeeID"
                >
                  <Select
                    placeholder="กรุณาเลือกผู้บันทึกพัสดุ"
                    style={{ width: "100%" }}
                    value={employees.find((employee) => employee.ID === parseInt(employeeID || "", 10))?.ID} // ดึงค่า ID ของ employee จาก localStorage
                    options={employees.map((employee) => ({
                      value: employee.ID,
                      label: `${employee.FirstName} ${employee.LastName}`,
                    }))}
                    disabled // ปิดการเลือก (เพราะต้องการใช้ค่า employeeID จาก localStorage)
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="ประเภทพัสดุ"
                  name="IdentifyStatusID"
                  rules={[
                    {
                      required: true,
                      message: "กรุณาระบุประเภทพัสดุ !",
                    },
                  ]}
                >
                  <Select
                    id="randomIdentifyStatusID"
                    placeholder="กรุณาเลือกประเภทพัสดุ"
                    style={{ width: "100%" }}
                    options={identifyStatus.map((identifyStatus) => ({
                      value: identifyStatus.ID,
                      label: identifyStatus.Identify,
                    }))}
                    onChange={handleIdentifyStatusChange}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="ผู้รับพัสดุ"
                  name="MemberID"
                >
                  <Select
                    id="randomMemberID"
                    showSearch // เพิ่มคุณสมบัตินี้เพื่อเปิดใช้งานการพิมพ์ค้นหา
                    placeholder="กรุณาเลือกผู้รับพัสดุกรณีพบเจ้าของพัสดุ" // ข้อความเริ่มต้นเมื่อไม่มีการเลือก
                    style={{ width: "100%" }}
                    options={members.map((member) => ({
                      value: member.ID,
                      label: member.PhoneNumber,
                    }))}
                    disabled={selectedIdentifyStatusID === 1} // ปิดการเลือกถ้า IdentifyStatusID = 1
                    filterOption={(input, option) =>
                      (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                    } // ฟังก์ชันนี้ช่วยให้การค้นหาทำงานโดยเปรียบเทียบข้อความที่พิมพ์กับ label
                  />
                </Form.Item>

              </Col>           
          </Row>
          <Row justify="center">
            <Col style={{ marginTop: "40px" }}>
              <Form.Item>
                <Space>
                  <Link to="/parcel">
                    <Button htmlType="button" style={{ marginRight: "10px" , backgroundColor:"#e0dede"}}>
                      ยกเลิก
                    </Button>
                  </Link>

                  <Button
                    type="primary"
                    htmlType="submit"
                    // style={{ backgroundColor: "rgb(218, 165, 32)" }}
                  >
                    ยืนยัน
                  </Button>
                </Space>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>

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
}

export default ParcelCreate;
            
            

  

