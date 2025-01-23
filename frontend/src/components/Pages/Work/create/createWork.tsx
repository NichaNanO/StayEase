import { useEffect, useState } from "react";
import {
  Space,
  Button,
  Col,
  Row,
  Divider,
  Form,
  Input,
  Card,
  message,
  Select,
  //Modal,
  DatePicker,
  // TimePicker
} from "antd";

import { WorkInterface } from "../../../../interfaces/IWork";
import { ServiceTypeInterface } from "../../../../interfaces/IServiceType";
import { MemberInterface } from "../../../../interfaces/Member";
import { RoomInterface } from "../../../../interfaces/Room";
import {  CreateWork, GetServiceType, GetMembers,GetRooms } from "../../../../services/https";

import { useNavigate, Link } from "react-router-dom";
import moment from "moment";
import dayjs from 'dayjs';

function WorkCreate() {
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const memberID = localStorage.getItem("memberID");

  const [serviceType, setServiceType] = useState<ServiceTypeInterface[]>([]);
  const [members, setMembers] = useState<MemberInterface[]>([]);
  const [rooms, setRooms] = useState<RoomInterface[]>([]);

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

  const getServiceType = async () => {
    try {
      const res = await GetServiceType(); // Fetch data from the API

      if (res.status === 200) {
        setServiceType(res.data); // Set the data from the API response
      } else {
        setServiceType([]);
        messageApi.error(res.data.error || "ไม่สามารถดึงข้อมูลได้");
      }
    } catch (error) {
      setServiceType([]);
      messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูล");
    }
  };

  const getRooms = async () => {
    try {
      const res = await GetRooms(); // Fetch data from the API

      if (res.status === 200) {
        setRooms(res.data); // Set the data from the API response
      } else {
        setRooms([]);
        messageApi.error(res.data.error || "ไม่สามารถดึงข้อมูลได้");
      }
    } catch (error) {
      setRooms([]);
      messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูล");
    }
  };

  useEffect(() => {
    getServiceType();
    getmembers();
    getRooms();
  }, []);

  
  const onFinish = async (values: WorkInterface) => {
  
     values.MemberID = parseInt(memberID || "", 10);
     //console.log("Parcel Datava:", values.EmployeeID);
     const res = await CreateWork(values);
     //console.log("Parcel Data:", values);
    if (res.status === 201) {
      messageApi.open({
        type: "success",
        content: res.data.message,
      });
      setTimeout(() => {
        navigate("/work");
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
        <h1>เพิ่มคำขอบริการหอพัก</h1>
        <Divider />
        <Form
          name="basic"
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off" // Disable form-level autocomplete
          initialValues={{
            MemberID: parseInt(memberID || "", 10), // ตั้งค่าเริ่มต้นให้ EmployeeID
          }}
        >
          <Row gutter={[16, 0]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="ประเภทบริการ"
                  name="ServiceTypeID"
                  rules={[
                    {
                      required: true,
                      message: "กรุณาระบุประเภทบริการ !",
                    },
                  ]}
                >
                  <Select
                    id="randomServiceTypeID"
                    placeholder="กรุณาเลือกประเภทบริการ"
                    style={{ width: "100%" }}
                    options={serviceType.map((serviceType) => ({
                      value: serviceType.ID,
                      label: serviceType.ServiceName,
                    }))}
                  />
                </Form.Item>
            </Col> 
            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="ค่าบริการ"
                  name="ServiceTypeID"
                >
                  <Select
                    id="randomServiceTypeID"
                    placeholder="กรุณาเลือกประเภทบริการ"
                    style={{ width: "100%" }}
                    options={serviceType.map((serviceType) => ({
                      value: serviceType.ID,
                      label: serviceType.Cost,
                    }))}
                    disabled
                  />
                </Form.Item>
            </Col>      
            <Col xs={24} sm={24} md={24} lg={24} xl={24}>
                <Form.Item
                  label="รายละเอียด"
                  name="Description" // Use a less predictable name attribute
                  rules={[{ required: true, message: "กรุณากรอกรายละเอียดคำขอ!" }]}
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
                  label="ห้อง"
                  name="RoomID"
                >
                  <Select
                    id="randomRoomID"
                    placeholder="กรุณาเลือกห้อง"
                    style={{ width: "100%" }}
                    showSearch // เปิดใช้งานการค้นหา
                    filterOption={(input, option) => {
                      // กรองตัวเลือกจากชื่อและตำแหน่ง
                      const label = option?.label || '';
                      return label.toLowerCase().includes(input.toLowerCase());
                    }}
                    options={rooms.map((rooms) => ({
                      value: rooms.ID,
                      label: rooms.RoomName,
                    }))}
                  />
                </Form.Item>
            </Col> 
            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="วันเวลาที่ต้องการรับบริการ"
                  name="StartDate"
                  rules={[
                    {
                      required: true,
                      message: "กรุณาเวลาที่ต้องการรับบริการ !",
                    },
                  ]}
                >
                  <DatePicker 
                  id="randomStartDate"
                  style={{ width: "100%" }} 
                  showTime // เพิ่มตัวเลือกเวลา
                  placeholder="กรุณาเลือกวันและเวลา"
                  disabledDate={(current) => current && current < moment().startOf('day')}
                  disabledTime={(current) => {
                    // If the date is today, disable past hours, minutes, and seconds
                    if (current && current.isSame(dayjs(), 'day')) {
                      return {
                        disabledHours: () => [...Array(24).keys()].slice(0, dayjs().hour()),
                        disabledMinutes: () => {
                          if (current.hour() === dayjs().hour()) {
                            return [...Array(60).keys()].slice(0, dayjs().minute());
                          }
                          return [];
                        },
                        disabledSeconds: () => {
                          if (current.hour() === dayjs().hour() && current.minute() === dayjs().minute()) {
                            return [...Array(60).keys()].slice(0, dayjs().second());
                          }
                          return [];
                        },
                      };
                    }
                    return {}; // No time restrictions for future days
                  }}
                />
                </Form.Item>
            </Col>
            
            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="ผู้ยื่นคำขอ"
                  name="MemberID"
                >
                  <Select
                    placeholder="กรุณาเลือกผู้ยื่นคำขอ"
                    style={{ width: "100%" }}
                    value={members.find((member) => member.ID === parseInt(memberID || "", 10))?.ID} // ดึงค่า ID ของ employee จาก localStorage
                    options={members.map((member) => ({
                      value: member.ID,
                      label: `${member.FirstName} ${member.LastName}`,
                    }))}
                    disabled // ปิดการเลือก (เพราะต้องการใช้ค่า employeeID จาก localStorage)
                  />
                </Form.Item>
            </Col>
                  
          </Row>
          <Row justify="center">
            <Col style={{ marginTop: "40px" }}>
              <Form.Item>
                <Space>
                  <Link to="/work">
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

    </div>
  );
}

export default WorkCreate;
            
            

  

