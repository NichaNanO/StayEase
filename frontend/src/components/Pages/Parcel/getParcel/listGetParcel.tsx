import { useState, useEffect } from "react";
import { Table, Button, Col, Row, Divider, message,  } from "antd";
import { CheckOutlined   } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { GetParcels} from "../../../../services/https/index";
import { ParcelInterface } from "../../../../interfaces/IParcel";
import {  useNavigate } from "react-router-dom";

import ParcelNull from  '../../../../assets/parcelNull.png'

import dayjs from "dayjs";
import "dayjs/locale/th";
//ไปเวลาไทย
dayjs.locale("th");

export default function GetParcel() {
  const navigate = useNavigate();
  const [parcels, setParcels] = useState<ParcelInterface[]>([]);
  const [messageApi, contextHolder] = message.useMessage();


  const memberID = localStorage.getItem("memberID");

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
      //     <img src={record.ParcelPicture} className="profile" />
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
      // {
      //   title: "วันที่รับพัสดุ",
      //   dataIndex: "MemberPickupDate",
      //   key: "member_pickup_date",
      //   render: (text) => text ?  <div>{dayjs(text).format("dddd DD MMM YYYY")}</div> : "-" ,// If text is null or undefined, display "-"
      // },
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
        render: (record) => <>{record.Employee?.FirstName && record.Employee?.LastName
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
            <Button
                type="primary"
                icon={<CheckOutlined/>}
                size="middle"
                className="btn"
                style={{ color: '#333333', }}
                onClick={() => navigate(`/parcels/edit/${record.ID}`)}
            >
                รับพัสดุ
            </Button>
            ),
        }
  
    ];
    const getParcels = async () => {
        try {
          const res = await GetParcels(); // Fetch data from the API
      
          if (res.status === 200) {
            // กรองข้อมูลเฉพาะที่มี GetItemStatusID === 1
            const filteredParcels = res.data.filter((parcel: ParcelInterface) => 
              parcel.GetItemStatusID === 1 && (
              parcel.MemberID === parseInt(memberID || "", 10) || parcel.IdentifyStatusID === 1
            ) // เปรียบเทียบกับ memberID ที่ดึงมาจาก localStorage
          );
          const sortedParcels = filteredParcels.sort((a: ParcelInterface, b: ParcelInterface) => {// 1 ให้ b,a -1 ให้ a,b
            if (a.IdentifyStatusID === 2 && b.IdentifyStatusID !== 2) {
              return -1; // เอา a ขึ้นก่อน
            }
            if (a.IdentifyStatusID !== 2 && b.IdentifyStatusID === 2) {
              return 1; // เอา b ขึ้นก่อน
            }
            return 0; // ไม่เปลี่ยนตำแหน่งถ้าเงื่อนไขเท่ากัน
          });
            // setParcels(filteredParcels); // Set the filtered data to the state
            setParcels(sortedParcels); // Set the filtered data to the state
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
        </>
      );
    }
    

