import { useState, useEffect } from "react";
import { Space, Table, Button, Col, Row, Divider, message, Dropdown, Modal } from "antd";
import { PlusOutlined, DeleteOutlined, EditOutlined, DashOutlined  } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { GetParcels, DeleteParcelByID} from "../../../services/https/index";
import { ParcelInterface } from "../../../interfaces/IParcel";
import { Link, useNavigate } from "react-router-dom";
import ParcelNull from  '../../../assets/parcelNull.png'

import dayjs from "dayjs";
import "dayjs/locale/th";
//ไปเวลาไทย
dayjs.locale("th");

export default function Parcel() {
  const navigate = useNavigate();
  const [parcels, setParcels] = useState<ParcelInterface[]>([]);
  const [messageApi, contextHolder] = message.useMessage();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedParcelId, setSelectedParcelId] = useState<string | null>(null);

  // const positionID = parseInt(localStorage.getItem("positionID") || "0");

  const columns: ColumnsType<ParcelInterface> = [
      // {
      //   title: "รูปพัสดุ",
      //   dataIndex: "ParcelPicture",
      //   key: "parcelPicture",
      //   width: "15%",
      //   render: (text, record, index) => {
      //     void text;
      //     void index;
      //     // void เป็นการอ่านค่าตัวแปร แต่ไม่ต้องการใช้งานช่วยแก้ปัญหา declared but never read
      //   return (
      //     <img src={record.ParcelPicture} />
      //   )}
      // },
      {
        title: "รูปพัสดุ",
        dataIndex: "ParcelPicture",
        key: "parcelPicture",
        width: "15%",
        render: (text, record, index) => (
          text&&record.ParcelPicture ? (
            <img src={text} width={200} height={200} alt={`Parcel ${index}`} />
          ) : (
            <img src={ParcelNull} width={200} height={200} alt="Parcel" />
          )
        )
      },
      {
        title: "รายละเอียด",
        dataIndex: "Description",
        key: "description",
      },
      {
        title: "วันที่พัสดุถึงหอพัก",
        dataIndex: "EmployeeReceivedDate",
        key: "employee_received_date",
        render: (text) => text ? <div>{dayjs(text).format("DD MMM YYYY")}</div> : "-" ,// If text is null or undefined, display "-"
      },
      {
        title: "วันที่รับพัสดุ",
        dataIndex: "MemberPickupDate",
        key: "member_pickup_date",
        render: (text) => text ?  <div>{dayjs(text).format("DD MMM YYYY")}</div> : "-" ,// If text is null or undefined, display "-"
      },
      {
        title: "น้ำหนัก (Kg)",
        dataIndex: "Weight",
        key: "weight",
      },
      {
        title: "พัสดุของ",
        key: "Member",
        render: (record) => <>
        {record.Member?.FirstName && record.Member?.LastName
          ? `${record.Member.FirstName} ${record.Member.LastName}` 
          : <div style={{ color: "blue" }}>ไม่ระบุ</div>}
          </>,
      },
      {
        title: "บันทึกโดยโดย",
        key: "Employee",
        render: (record) => <>
        {record.Employee?.FirstName && record.Employee?.LastName
          ? `${record.Employee.FirstName} ${record.Employee.LastName}` 
          : "ไม่ระบุ"}</>,
      },
      // {
      //   title: "สถานะ",
      //   dataIndex: "GetItemStatus",
      //   //render: (record) => <>{record.GetItemStatus?.Status || "ไม่มี"}</>,
      //   render: (text) => (
      //     <>{text?.Status || "ไม่มี"}</>  // ใช้ text ที่ตรงกับโครงสร้างข้อมูล
      //   ),
      // },
      {
        title: "สถานะ",
        dataIndex: "GetItemStatus",
        render: (text) => {
          const status = text?.Status || "ไม่มี";
          let statusColor = "";
      
          // กำหนดสีตามสถานะ
          if (status === "รับพัสดุแล้ว") {
            statusColor = "green"; // สีเขียวสำหรับสถานะรับพัสดุแล้ว
          } else if (status === "ยังไม่รับพัสดุ") {
            statusColor = "red"; // สีแดงสำหรับสถานะยังไม่รับพัสดุ
          } else {
            statusColor = "gray"; // สีเทาสำหรับสถานะอื่น ๆ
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
          <Dropdown
            menu={{
              items: [
                {
                  label: "แก้ไขข้อมูล",
                  key: "1",
                  icon: <EditOutlined />,
                  onClick: () => navigate(`/parcel/edit/${record.ID}`),
                },
                {
                  label: "ลบข้อมูล",
                  key: "2",
                  icon: <DeleteOutlined />,
                  onClick: () => showDeleteConfirmModal(record.ID),
                  danger: true,
                },
              ],
            }}
          >
            <Button type="primary" icon={<DashOutlined />} size={"middle"} className="btn" />
          </Dropdown>
        ),
      },
  
    ];

    const showDeleteConfirmModal = (id: string) => {
        setSelectedParcelId(id);
        setIsModalVisible(true);
      };
    
    const handleDeleteParcel = async () => {
        if (selectedParcelId) {
          try {
            const res = await DeleteParcelByID(selectedParcelId);
            if (res.status === 200) {
              messageApi.success("ลบข้อมูลพัสดุสำเร็จ");
              await getParcels(); // Refresh the list after deleting a member
              //console.log("Updated Parcels:", await getParcels());
            } else {
              messageApi.error(res.data.error || "ไม่สามารถลบข้อมูลได้");
            }
          } catch (error) {
            messageApi.error("เกิดข้อผิดพลาดในการลบข้อมูล");
          } finally {
            setIsModalVisible(false);
            setSelectedParcelId(null);
          }
        }
    };
    const getParcels = async () => {
        try {
          const res = await GetParcels(); // Fetch data from the API
    
          if (res.status === 200) {
            setParcels(res.data); // Set the data from the API response
          } else {
            messageApi.error(res.data.error || "ไม่สามารถดึงข้อมูลได้");
          }
        } catch (error) {
          messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูล");
        }
    };

    useEffect(() => {
        getParcels();
    }, []);

    return (
        <>
          {contextHolder}
          <Row>
            <Col span={12}>
              <h1>ข้อมูลพัสดุ</h1>
            </Col>
    
            <Col span={12} style={{ textAlign: "end", alignSelf: "center" }}>
            {/* {(positionID === 1 || positionID === 3) && ( // แสดงปุ่มเฉพาะเมื่อ positionID เป็ย IT และ ผู้ดูแลหอพัก */}
              <Space>
                <Link to="/parcel/create">
                  <Button type="primary" icon={<PlusOutlined />} style={{ backgroundColor: "rgb(218, 165, 32)" }}>
                    เพิ่มพัสดุ
                  </Button>
                </Link>
              </Space>
            {/* )} */}
            </Col>
    
          </Row>
    
          <Divider />
    
          <div style={{ marginTop: 20 }}>
            <Table
              rowKey="ID"
              columns={columns}
              dataSource={parcels} // Data from the API
              pagination={{ pageSize: 5 }}
              style={{ width: "100%", overflowX: "auto" }}
            />
          </div>
    
          <Modal
            title="ยืนยันการลบ"
            visible={isModalVisible}
            onOk={handleDeleteParcel}
            onCancel={() => setIsModalVisible(false)}
            okType="danger"
            okText="ลบ"
            cancelText="ยกเลิก"
          >
            <p>คุณแน่ใจหรือว่าต้องการลบข้อมูลนี้?</p>
          </Modal>
        </>
      );
    }
    

