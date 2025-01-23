import { useState, useEffect } from "react";
import { Table, Button, Col, Row, Divider, message } from "antd";
import {EditOutlined  } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { GetWorks, } from "../../../../services/https/index";
import { WorkInterface } from "../../../../interfaces/IWork";
import { useNavigate } from "react-router-dom";

//import './ListReportWork.module.css';
// import styles from './ListReportWork.module.css';

// import { Link, useNavigate } from "react-router-dom";

import dayjs from "dayjs";
import "dayjs/locale/th";
//ไปเวลาไทย
dayjs.locale("th");

export default function ListReportWork() {
    const navigate = useNavigate();
    const [works, setWorks] = useState<WorkInterface[]>([]);
    const [messageApi, contextHolder] = message.useMessage();

    const employeeID = localStorage.getItem("employeeID");  // ดึงค่า MemberID จาก localStorage
  
    const columns: ColumnsType<WorkInterface> = [
        {
          title: "รายละเอียด",
          dataIndex: "Description",
          key: "description",
        },
        {
          title: "ห้อง",
          key: "Room",
          render: (record) => <>
          {record.Room?.RoomName ? `${record.Room.RoomName}` : "ไม่มี"}
        </>,
        },
        {
          title: "เวลาเริ่มทำงาน",
          dataIndex: "StartDate",
          key: "start_date",
          // align: "center",
          render: (text) => text ? <div>{dayjs(text).format("DD MMM YYYY HH:mm:ss")}</div> : "-" ,// If text is null or undefined, display "-"
          //render: (text) => text ? <p>{dayjs(text).format("dddd DD MMM YYYY HH:mm:ss")}</p> : "-" ,// If text is null or undefined, display "-"
        },
        // {
        //   title: "เวลาที่ทำงานเสร็จ",
        //   dataIndex: "FinishDate",
        //   key: "finish_date",
        //   // align: "center",
        //   render: (text) => text ?  <div>{dayjs(text).format("DD MMM YYYY HH:mm:ss")}</div> : "-" ,// If text is null or undefined, display "-"
        // },
        {
          title: "ค่าบริการ (บาท)",
          key: "ServiceType",
          render: (record) => <>
          {record.ServiceType?.Cost ? `${record.ServiceType.Cost}` : "ฟรี"}
        </>,
        },
        // {
        //     title: "ค่าใช้จ่าย (บาท)",
        //     dataIndex: "WorkExpenses",
        //     key: "work_expenses",
        // },
        {
          title: "ผู้ยื่นคำขอ",
          key: "Member",
          render: (record) => <>
          {record.Member?.FirstName && record.Member?.LastName
            ? `${record.Member.FirstName} ${record.Member.LastName}` 
            : "ไม่ระบุ"}
            </>,
        },
        {
          title: "ผู้รับผิดชอบ",
          key: "Employee",
          render: (record) => <>
          {record.Employee?.FirstName && record.Employee?.LastName
            ? `${record.Employee.FirstName} ${record.Employee.LastName}` 
            : "-"}</>,
        },
        {
          title: "ประเภทงาน",
          dataIndex: "ServiceType",
          //render: (record) => <>{record.GetItemStatus?.Status || "ไม่มี"}</>,
          render: (text) => (
            <>{text?.ServiceName || "ไม่มี"}</>  // ใช้ text ที่ตรงกับโครงสร้างข้อมูล
          ),
        },
        // {
        //     title: "สถานะ",
        //     dataIndex: "TaskStatus",
        //     //render: (record) => <>{record.GetItemStatus?.Status || "ไม่มี"}</>,
        //     render: (text) => (
        //       <>{text?.WorkStatus || "ไม่มี"}</>  // ใช้ text ที่ตรงกับโครงสร้างข้อมูล
        //     ),
        //   },
        {
          title: "สถานะ",
          dataIndex: "TaskStatus",
          render: (text) => {
            const status = text?.WorkStatus || "ไม่มี";
            let statusColor = "";
        
            // กำหนดสีตามสถานะ
            if (status === "รอการมอบหมายงาน") {
              statusColor = "orange"; // สีส้มสำหรับสถานะรอการมอบหมายงาน
            } else if (status === "งานได้รับการมอบหมายแล้ว") {
              statusColor = "blue"; // สีน้ำเงินสำหรับสถานะงานได้รับการมอบหมายแล้ว
            } else if (status === "งานเสร็จสมบูรณ์") {
              statusColor = "green"; // สีเขียวสำหรับสถานะงานเสร็จสมบูรณ์
            } else {
              statusColor = "gray"; // สีเทาสำหรับสถานะอื่น ๆ หรือไม่มีข้อมูล
            }
        
            return (
              <span style={{ color: statusColor }}>
                {status}
              </span>
            );
          },
        },  
        {
            title: "จัดการ",
            render: (record) => (
                <Button
                    type="primary"
                    icon={<EditOutlined />}  // เปลี่ยนจาก DeleteOutlined เป็น EditOutlined
                    size="middle"
                    className="btn"
                    // className={styles.btn}
                    style={{ color: '#333333' }}
                    onClick={() => navigate(`/completeWork/edit/${record.ID}`)} // แก้ไขลิงก์เพื่อไปยังหน้าการแก้ไข
                >
                    เสร็จสิ้นการทำงาน
                </Button>
            ),
        }
    
      ];
      const getWorks = async () => {
          try {
            const res = await GetWorks(); // Fetch data from the API
      
            if (res.status === 200) {
                const filteredWorks = res.data.filter((work: WorkInterface) => work.TaskStatusID === 2 && work.EmployeeID === parseInt(employeeID || "", 10));
                setWorks(filteredWorks); // Set the filtered data to the state
                //setWorks(res.data); // Set the data from the API response
            } else {
              messageApi.error(res.data.error || "ไม่สามารถดึงข้อมูลได้");
            }
          } catch (error) {
            messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูล");
          }
      };
  
      useEffect(() => {
          getWorks();
      }, []);
  
      return (
          <>
            {contextHolder}
            <Row>
              <Col span={12}>
                <h1 /*className={styles.title}*/>รายการคำขอ</h1>
              </Col>
            </Row>
      
            <Divider />
      
            <div style={{ marginTop: 20 } } /*className={styles.tableContainer}*/ >
              <Table
                rowKey="ID"
                columns={columns}
                dataSource={works} // Data from the API
                pagination={{ pageSize: 5 }}
                style={{ width: "100%", overflowX: "auto" }}
                // className={styles.customTable}
              />
            </div>
          </>
        );
      }