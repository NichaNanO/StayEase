import { useState, useEffect } from "react";
import { Space, Table, Button, Col, Row, Divider, message, Modal } from "antd";
import { PlusOutlined, DeleteOutlined   } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { GetWorks, DeleteWorkByID} from "../../../../services/https/index";
import { WorkInterface } from "../../../../interfaces/IWork";
import { Link } from "react-router-dom";
//import { Link, useNavigate } from "react-router-dom";

import dayjs from "dayjs";
import "dayjs/locale/th";
//ไปเวลาไทย
dayjs.locale("th");

export default function Work() {
    // const navigate = useNavigate();
    const [works, setWorks] = useState<WorkInterface[]>([]);
    const [messageApi, contextHolder] = message.useMessage();
    const [isModalVisible, setIsModalVisible] = useState(false);
    const [selectedWorkId, setSelectedWorkId] = useState<string | null>(null);

    const memberID = localStorage.getItem("memberID");  // ดึงค่า MemberID จาก localStorage
  
    const columns: ColumnsType<WorkInterface> = [
        {
          title: "รายละเอียด",
          dataIndex: "Description",
          key: "description",
        },
        {
          title: "เวลาเริ่มทำงาน",
          dataIndex: "StartDate",
          key: "start_date",
          render: (text) => text ? <div>{dayjs(text).format("DD MMM YYYY HH:mm:ss")}</div> : "-" ,// If text is null or undefined, display "-"
          //render: (text) => text ? <p>{dayjs(text).format("dddd DD MMM YYYY HH:mm:ss")}</p> : "-" ,// If text is null or undefined, display "-"
        },
        {
          title: "เวลาที่ทำงานทำงานเสร็จ",
          dataIndex: "FinishDate",
          key: "finish_date",
          render: (text) => text ?  <div>{dayjs(text).format("DD MMM YYYY HH:mm:ss")}</div> : "-" ,// If text is null or undefined, display "-"
        },
        {
          title: "ค่าบริการ",
          key: "ServiceType",
          render: (record) => <>
          {record.ServiceType?.Cost ? `${record.ServiceType.Cost}` : "ฟรี"}
        </>,
        },
        {
          title: "ห้อง",
          key: "Room",
          render: (record) => <>
          {record.Room?.RoomName ? `${record.Room.RoomName}` : "ไม่มี"}
        </>,
        },
        // {
        //   title: "ห้อง",
        //   key: "Room",
        //   render: (record) => {
        //     console.log("Record Room:", record.Room);  // Debugging
        //     return <>{record.Room?.RoomName || "ไม่มี"}</>;
        //   },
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
        // },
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
                icon={<DeleteOutlined />}
                size="large"
                className="btn"
                style={{ color: '#333333', }}
                onClick={() => showDeleteConfirmModal(record.ID)}
                danger = {true}
            >
            </Button>
            ),
        }
    
      ];
  
      const showDeleteConfirmModal = (id: string) => {
          setSelectedWorkId(id);
          setIsModalVisible(true);
        };
      
      const handleDeleteWork = async () => {
          if (selectedWorkId) {
            try {
              const res = await DeleteWorkByID(selectedWorkId);
              if (res.status === 200) {
                messageApi.success("ยกเลิกคำขอสำเร็จ");
                await getWorks(); // Refresh the list after deleting a member
                //console.log("Updated Parcels:", await getParcels());
              } else {
                messageApi.error(res.data.error || "ไม่สามารถลบข้อมูลได้");
              }
            } catch (error) {
              messageApi.error("เกิดข้อผิดพลาดในการลบข้อมูล");
            } finally {
              setIsModalVisible(false);
              setSelectedWorkId(null);
            }
          }
      };
      const getWorks = async () => {
          try {
            const res = await GetWorks(); // Fetch data from the API
      
            if (res.status === 200) {
                const filteredWorks = res.data.filter((work: WorkInterface) => work.MemberID === parseInt(memberID || "0", 10));
                setWorks(filteredWorks); // Set the filtered data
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
                <h1>รายการคำขอ</h1>
              </Col>
      
              <Col span={12} style={{ textAlign: "end", alignSelf: "center" }}>
                <Space>
                  <Link to="/work/create">
                    <Button type="primary" icon={<PlusOutlined />} style={{ backgroundColor: "rgb(218, 165, 32)" }}>
                      เพิ่มคำขอ
                    </Button>
                  </Link>
                </Space>
              </Col>
      
            </Row>
      
            <Divider />
      
            <div style={{ marginTop: 20 }}>
              <Table
                rowKey="ID"
                columns={columns}
                dataSource={works} // Data from the API
                pagination={{ pageSize: 5 }}
                style={{ width: "100%", overflowX: "auto" }}
              />
            </div>
      
            <Modal
              title="ยืนยันการลบ"
              visible={isModalVisible}
              onOk={handleDeleteWork}
              onCancel={() => setIsModalVisible(false)}
              okType="danger"
              okText="ลบ"
              cancelText="ยกเลิก"
            >
              <p>คุณแน่ใจหรือว่าต้องการลบคำขอนี้?</p>
            </Modal>
          </>
        );
      }