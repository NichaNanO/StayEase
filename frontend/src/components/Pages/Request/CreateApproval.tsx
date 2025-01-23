import { useParams, useNavigate, Link } from "react-router-dom";
import { GetRequestById, CreateApproval, GetAllStatuses, UpdateRequestById, DeleteRequestById } from "../../../services/https/index";
import { ApprovalInterface } from "../../../interfaces/Approval";
import { StatusInterface } from "../../../interfaces/Status";
import { message, Card, Form, Button, Divider, Row, Col, Space, DatePicker, Select } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { useEffect, useState } from "react";
import dayjs from "dayjs";
import ReactQuill from "react-quill"; // นำเข้า ReactQuill
import 'react-quill/dist/quill.snow.css'; // สไตล์สำหรับ Quill

function ApprovalCreate() {
  const { id } = useParams(); // รับ Request ID จาก URL
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const [status, setStatus] = useState<StatusInterface[]>([]);
  const [notes, setNotes] = useState(""); // เก็บค่าเนื้อหาของ Quill Editor

  const onGetStatus = async () => { // ฟังก์ชันดึงประเภทจาก API
    const res = await GetAllStatuses(); // เรียกใช้ API เพื่อดึงประเภทคำขอทั้งหมด
    if (res.status == 200) {
      // กรองสถานะที่ ID เท่ากับ 1 ออก
      const filteredStatus = res.data.filter((item: StatusInterface) => item.ID !== 1);
      setStatus(filteredStatus); // ถ้าสำเร็จ ให้เก็บข้อมูลประเภทคำขอลงใน state
    } else {
      messageApi.open({
        type: "error",
        content: "ไม่พบประเภท", // แสดงข้อความเมื่อไม่สามารถดึงประเภทได้
      });
      setTimeout(() => {
        navigate("/approval"); // ถ้าไม่สามารถดึงประเภทได้ ให้กลับไปที่หน้าคำขอ
      }, 2000);
    }
  };

  const fetchRequestData = async (id: string) => {
    try {
      const res = await GetRequestById(id);
      if (res.status === 200) {
        console.log("Request Data:", res.data);
        // ดึงข้อมูลคำขอมาใช้งานในฟอร์ม (ถ้าจำเป็น)
      } else {
        messageApi.open({
          type: "error",
          content: "ไม่สามารถดึงข้อมูลคำขอได้",
        });
        navigate("/approval");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const onFinish = async (values: ApprovalInterface) => {
    const employeeID = localStorage.getItem("employeeID"); // ดึง employeeID จาก localStorage
    if (!employeeID) {
      messageApi.open({
        type: "error",
        content: "ไม่พบข้อมูลผู้ใช้งาน",
      });
      return;
    }
    const data = {
      ...values,
      RequestID: Number(id), // แปลง id ให้เป็นตัวเลข
      Notes: notes, // ใช้ค่าที่เก็บใน Quill Editor
      EmployeeID: parseInt(employeeID), // เพิ่ม EmployeeID จาก localStorage
    };
    console.log("Data to be sent:", data);
  
    try {
      // เริ่มต้นทั้งสองคำขอ (update และ create) พร้อมกัน
      const [updateRes, createRes] = await Promise.all([
        id ? UpdateRequestById(id, data) : Promise.resolve(null),  // ถ้ามี id ให้ทำการอัพเดต
        CreateApproval(data), // ทำการสร้างข้อมูลการอนุมัติใหม่
      ]);
  
      // ตรวจสอบผลลัพธ์ของการอัพเดตคำขอ
      if (updateRes && updateRes.status !== 200) {
        messageApi.open({
          type: "error",
          content: updateRes.data.error || "เกิดข้อผิดพลาดในการอัพเดตข้อมูลคำขอ",
        });
        return;
      }
  
      // ตรวจสอบผลลัพธ์ของการสร้างการอนุมัติ
      if (createRes.status === 201) {
        messageApi.open({
          type: "success",
          content: "เพิ่มข้อมูลการอนุมัติสำเร็จ!",
        });
  
        // ลบคำขอหลังจากการอนุมัติสำเร็จ
        const deleteRes = await DeleteRequestById(id!);
        if (deleteRes.status === 200) {
          messageApi.open({
            type: "success",
            content: "คำขอถูกลบเรียบร้อยแล้ว",
          });
        } else {
          messageApi.open({
            type: "error",
            content: deleteRes.data.error || "ไม่สามารถลบคำขอได้",
          });
        }
  
        setTimeout(() => navigate("/approval"), 2000);
      } else {
        messageApi.open({
          type: "error",
          content: createRes.data.error || "เกิดข้อผิดพลาดในการสร้างการอนุมัติ",
        });
      }
    } catch (error) {
      console.error(error);
      messageApi.open({
        type: "error",
        content: "เกิดข้อผิดพลาดในการประมวลผลคำขอ",
      });
    }
  };
  
  useEffect(() => {
    console.log("Request ID from URL:", id);
    if (id) {
      fetchRequestData(id);
    }
    onGetStatus();
  }, [id]);

  return (
    <div>
      {contextHolder}
      <Card>
        <h2>เพิ่มข้อมูลการอนุมัติ</h2>

        <Divider />
        <Form layout="vertical" onFinish={onFinish}>
          <Row gutter={[16, 0]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
              <Form.Item
                label="รายละเอียด"
                name="Notes"
                rules={[{ required: true, message: "กรุณากรอกรายละเอียด!" }]}
              >
                <ReactQuill
                  value={notes}
                  onChange={setNotes} // เก็บค่าใน state
                  modules={{
                    toolbar: [
                      [{ 'header': '1'}, {'header': '2'}, { 'font': [] }],
                      [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                      ['bold', 'italic', 'underline'],
                      ['link'],
                      [{ 'align': [] }],
                      ['image'],
                    ],
                  }}
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
              <Form.Item
                label="วันที่ขอ"
                name="ApprovalDate"
                rules={[{ required: true, message: "กรุณาเลือกวันที่ขอ!" }]}
                initialValue={dayjs()}
              >
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </Col>

            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
              <Form.Item
                label="สถานะ"
                name="StatusID"
                rules={[{ required: true, message: "กรุณาเลือกสถานะ!" }]}
              >
                <Select defaultValue="" style={{ width: "100%" }}>
                  {status?.map((item) => (
                    <Select.Option key={item?.ID} value={item?.ID}>
                      {item?.Status}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>
          <Row justify="end">
            <Col style={{ marginTop: "40px" }}>
              <Form.Item>
                <Space>
                  <Link to="/approval">
                    <Button htmlType="button" style={{ marginRight: "10px" }}>
                      ยกเลิก
                    </Button>
                  </Link>

                  <Button type="primary" htmlType="submit" icon={<PlusOutlined />}>
                    ยืนยัน
                  </Button>
                </Space>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
}

export default ApprovalCreate;
