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
  DatePicker
} from "antd";

import { GetWorkByID, CompletedWork, GetEmployees,GetMembers,GetTaskStatus,GetServiceType,GetPositions,GetRooms} from "../../../../services/https";
import { useNavigate, Link, useParams } from "react-router-dom";


import { WorkInterface } from "../../../../interfaces/IWork";
import { EmployeeInterface } from "../../../../interfaces/Employee";
import { MemberInterface } from "../../../../interfaces/Member";
import { TaskStatusInterface } from "../../../../interfaces/ITaskStatus";
import { ServiceTypeInterface } from "../../../../interfaces/IServiceType";
import { PositionInterface } from "../../../../interfaces/Position";
import { RoomInterface } from "../../../../interfaces/Room";

import moment from "moment";
import dayjs from "dayjs";
import "dayjs/locale/th";
//ไปเวลาไทย
dayjs.locale("th");

function CompleteWork() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [messageApi, contextHolder] = message.useMessage();

    const [form] = Form.useForm();

    const [employees, setEmployees] = useState<EmployeeInterface[]>([]);
    const [members, setMembers] = useState<MemberInterface[]>([]);
    const [taskStatus, setTaskStatus] = useState<TaskStatusInterface[]>([]);
    const [serviceType, setServiceType] = useState<ServiceTypeInterface[]>([]);
    const [rooms, setRooms] = useState<RoomInterface[]>([]);

    const [positions, setPositions] = useState<PositionInterface[]>([]); // Store positions data


    const getWorkById = async (id: string) => {
        let res = await GetWorkByID(id);
        // console.log("Parcel Data:", res.data);

        if (res.status === 200) {
            //dayjs(res.data.StartDate).format("YYYY-MM-DD HH:mm:ss")// แปลงวันที่ด้วย dayjs
            //console.log("Work Data:", res.data);
            //const formattedStartDate = dayjs(res.data.StartDate).format("วันที่ DD เดือน MM ปี YYYY เวลา HH:mm:ss");
            form.setFieldsValue({
                Description: res.data.Description,

                // StartDate: formattedStartDate ,
                // FinishDate: res.data.FinishDate,

                // ParcelPicture:  res.data.ParcelPicture,
                WorkExpenses:  res.data.WorkExpenses,

                TaskStatusID: 3,
                MemberID: res.data.MemberID,
                EmployeeID: res.data.EmployeeID,
                ServiceTypeID: res.data.ServiceTypeID,
                RoomID: res.data.RoomID,
            });          
        } else {
          messageApi.open({
            type: "error",
            content: "ไม่พบข้อมูลคำขอรับบริการ",
          });
          setTimeout(() => {
            navigate("/completeWork");
          }, 2000);
        }
    };
    const getPositions = async () => {
        try {
            const res = await GetPositions(); // Fetch data from the API
      
            if (res.status === 200) {
              setPositions(res.data); // Set the data from the API response
            } else {
              setPositions([]);
              messageApi.error(res.data.error || "ไม่สามารถดึงข้อมูลได้");
            }
          } catch (error) {
            setPositions([]);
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
      const getMembers = async () => {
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

      const getTaskStatus = async () => {
        try {
          const res = await GetTaskStatus(); // Fetch data from the API
    
          if (res.status === 200) {
            setTaskStatus(res.data); // Set the data from the API response
          } else {
            setTaskStatus([]);
            messageApi.error(res.data.error || "ไม่สามารถดึงข้อมูลได้");
          }
        } catch (error) {
          setTaskStatus([]);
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

    const onFinish = async (values: WorkInterface) => {   
        const res = await CompletedWork(id, values);
        //console.log("Work Data:", values);
        if (res.status === 200) {
          messageApi.open({
            type: "success",
            content: res.data.message,
          });
          setTimeout(() => {
            navigate("/completeWork");
          }, 2000);
        } else {
          messageApi.open({
            type: "error",
            content: res.data.error,
          });
        }
      };

    useEffect(() => {
        if (id) {
            getWorkById(id);
          } else {
            // ถ้าไม่มี id ให้กลับไปยังหน้าหลักหรือแสดงข้อความผิดพลาด
            messageApi.error("ไม่พบข้อมูลคำขอรับบริการ");
            navigate("/completeWork");
          }
        getTaskStatus();
        getEmployees();
        getMembers();
        getServiceType();
        getPositions();
        getRooms();
    }, [id]);

    return (
    <div>
      {contextHolder}
      <Card>
        <h1>รายงานผลการทำงาน</h1>
        <Divider />
        <Form
          name="basic"
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off" // Disable form-level autocomplete
        >
          <Row gutter={[16, 0]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={24}>
                <Form.Item
                  label="รายละเอียด"
                  name="Description" // Use a less predictable name attribute
                //   rules={[{ required: true, message: "กรุณากรอกรายละเอียดพัสดุ!" }]}
                >
                  <Input 
                  disabled/>
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="ห้อง"
                  name="RoomID"
                >
                  <Select
                    id="randomRoomID"
                    style={{ width: "100%" }}
                    disabled
                    options={rooms.map((rooms) => ({
                      value: rooms.ID,
                      label: rooms.RoomName,
                    }))}
                  />
                </Form.Item>
              </Col>
              
              {/* <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="วันเวลาที่เริ่มงาน"
                  name="StartDate"
                >
                  <Input
                        
                        disabled // ปิดการแก้ไข
                    />
                </Form.Item>
              </Col> */}
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="ประเภทงาน"
                  name="ServiceTypeID"
                >
                  <Select
                    style={{ width: "100%" }}
                    disabled
                    options={serviceType.map((serviceType) => ({
                      value: serviceType.ID,
                      label: serviceType.ServiceName,
                    }))}
                    
                  />
                </Form.Item>
              </Col>
              
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="ผู้ส่งคำขอ"
                  name="MemberID"
                >
                  <Select
                    showSearch // เพิ่มคุณสมบัตินี้เพื่อเปิดใช้งานการพิมพ์ค้นหา
                    style={{ width: "100%" }}
                    options={members.map((member) => ({
                      value: member.ID,
                      label: `${member.FirstName} ${member.LastName}`, // แสดงชื่อและนามสกุล
                    }))}
                    disabled 

                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="อัพเดทสถานะเป็น"
                  name="TaskStatusID"
                >
                  <Select
                    style={{ width: "100%" }}
                    disabled
                    options={taskStatus.map((taskStatus) => ({
                      value: taskStatus.ID,
                      label: taskStatus.WorkStatus,
                    }))}
                    
                  />
                </Form.Item>
              </Col>

              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="ผู้รับผิดชอบงาน"
                  name="EmployeeID"
                >
                  <Select
                    showSearch // เพิ่มคุณสมบัตินี้เพื่อเปิดใช้งานการพิมพ์ค้นหา
                    placeholder="กรุณาเลือกผู้รับผิดชอบงาน" // ข้อความเริ่มต้นเมื่อไม่มีการเลือก
                    disabled
                    style={{ width: "100%" }}
                    options={employees.map((employee) => ({
                      value: employee.ID,
                      label: `${employee.FirstName} ${employee.LastName} - ${positions.find(position => position.ID === employee.PositionID)?.Name || 'ตำแหน่งไม่ระบุ'}`, // แสดงชื่อและนามสกุล
                    }))}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="วันเวลาที่ทำงานเสร็จ"
                  name="FinishDate"
                  rules={[
                    {
                      required: true,
                      message: "กรุณาเวลาที่ทำงานเสร็จ !",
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
                    // If the date is today, disable future hours, minutes, and seconds
                    if (current && current.isSame(dayjs(), 'day')) {
                      return {
                        disabledHours: () => [...Array(24).keys()].slice(dayjs().hour() + 1),
                        disabledMinutes: () => {
                          if (current.hour() === dayjs().hour()) {
                            return [...Array(60).keys()].slice(dayjs().minute() + 1);
                          }
                          return [];
                        },
                        disabledSeconds: () => {
                          if (current.hour() === dayjs().hour() && current.minute() === dayjs().minute()) {
                            return [...Array(60).keys()].slice(dayjs().second() + 1);
                          }
                          return [];
                        },
                      };
                    }
                    return {}; // No time restrictions for other days
                  }}
                />
              </Form.Item>
            </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="ค่าใช้จ่าย (บาท)"
                  name="WorkExpenses"
                  rules={[{ required: true, message: "กรุณากรอกค่าใช้จ่าย!" }]}
                >
                  <InputNumber
                  placeholder="กรุณาระบุค่าใช้จ่ายในการทำงาน"
                  style={{ width: "50%" }}
                  />
                </Form.Item>
              </Col>
                      
          </Row>
          <Row justify="center">
            <Col style={{ marginTop: "40px" }}>
              <Form.Item>
                <Space>
                  <Link to="/completeWork">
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

export default  CompleteWork;

