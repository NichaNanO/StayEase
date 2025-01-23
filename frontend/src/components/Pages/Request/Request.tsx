import { useState, useEffect } from "react";
import { Space, Table, Button, Col, Row, Divider, message, Tag, Modal } from "antd";
import { PlusOutlined, DeleteOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { GetAllRequests, DeleteRequestById } from "../../../services/https/index";
import { RequestInterface } from "../../../interfaces/Request";
import { Link, useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import "./Request.css";

function Request() {
  const navigate = useNavigate();
  const [request, setrequest] = useState<RequestInterface[]>([]);
  const [messageApi, contextHolder] = message.useMessage();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedNote, setSelectedNote] = useState<string>(""); // เก็บข้อความหมายเหตุ
  const myId = localStorage.getItem("id");

  const columns: ColumnsType<RequestInterface> = [
    {
      title: "ลำดับ",
      dataIndex: "ID",
      key: "ID",
    },

    {
      title: "ผู้ขอ",
      key: "EmployeeID",
      render: (record) => <>
        {record.Employee?.FirstName && record.Employee?.LastName
          ? `${record.Employee.FirstName} ${record.Employee.LastName}` 
          : "ไม่ระบุ"}</>,
    },

    {
      title: "ชื่อสิ่งของ",
      dataIndex: "ItemName",
      key: "ItemName",
    },

    {
      title: "จำนวน",
      dataIndex: "Quantity",
      key: "Quantity",
    },

    {
      title: "วัน/เดือน/ปี ที่ขอ",
      key: "DateRequested",
      render: (record) => (
        <>{dayjs(record.DateRequested).format("DD/MM/YYYY")}</>
      ),
    },

    {
      title: "ประเภท",
      key: "TypeID",
      render: (record) => (
        <>{record?.TypeID ? record.Type?.TypeName : "ไม่ระบุ"}</>
      ),
    },

    {
      title: "สถานะ",
      key: "StatusID",
      render: (record) => {
        let color = "";
        const statusName = record?.Status?.Status;

        switch (record?.StatusID) {
          case 1:
            color = "gold";
            break;
          case 2:
            color = "green";
            break;
          case 3:
            color = "red";
            break;
          default:
            color = "default";
        }

        return <Tag className="custom-tag" color={color}>{statusName}</Tag>;
      },
    },

    {
      title: "หมายเหตุ",
      key: "Note",
      render: (record) => (
        <Button
          className="note-request"
          type="primary" // เปลี่ยนเป็นปุ่มหลัก
          variant="outlined"
          onClick={() => {
            setSelectedNote(record.Note || "ไม่มีหมายเหตุ");
            setIsModalVisible(true);
          }}
        >
          ดูรายละเอียด
        </Button>
      ),
    },
    
    {
      title: "การจัดการ",
      render: (record) => (
        <Space>
          <Button
          color="primary" variant="outlined"
            onClick={() => navigate(`/request/edit/${record.ID}`)}
          >
            แก้ไขข้อมูล
          </Button>
          {myId !== record?.ID && (
            <Button
              color="danger"
              variant="outlined"
              icon={<DeleteOutlined />}
              onClick={() => handleDeleteRequest(record.ID)}
            >
              ลบ
            </Button>
          )}
        </Space>
      ),
    },
  ];

  const handleDeleteRequest = (id: string) => {
    Modal.confirm({
      title: "ยืนยันการลบข้อมูล",
      content: "คุณแน่ใจหรือไม่ที่จะลบคำขอนี้?",
      okText: "ยืนยัน",
      okType: "danger",
      cancelText: "ยกเลิก",
      onOk: async () => {
        const res = await DeleteRequestById(id);
        if (res.status === 200) {
          messageApi.open({
            type: "success",
            content: res.data.message,
          });
          await getRequest();
        } else {
          messageApi.open({
            type: "error",
            content: res.data.error,
          });
        }
      },
      onCancel() {
        console.log("การลบถูกยกเลิก");
      },
    });
  };
  // const getRequest = async () => {
  //   const res = await GetAllRequests();
  //   if (res.status === 200) {
  //     const storedEmployeeID = localStorage.getItem("employeeID");
  
  //     // ตรวจสอบว่า employeeID มีค่าหรือไม่ และแปลงเป็นตัวเลข
  //     const employeeID = storedEmployeeID ? parseInt(storedEmployeeID, 10) : null;
  
  //     const filteredData = res.data.filter(
  //       (request: RequestInterface) =>
  //         request.StatusID === 1 &&
  //         employeeID !== null && 
  //         (request.EmployeeID ?? 0) === employeeID
  //     );
  
  //     const sortedData = filteredData.sort(
  //       (a: RequestInterface, b: RequestInterface) =>
  //         new Date(b.DateRequested || 0).getTime() - new Date(a.DateRequested || 0).getTime()
  //     );
  
  //     setrequest(sortedData);
  //   } else {
  //     setrequest([]);
  //     messageApi.open({
  //       type: "error",
  //       content: res.data.error,
  //     });
  //   }
  // };
  const getRequest = async () => {
    const res = await GetAllRequests();
    console.log(res)
    if (res.status === 200) {
      const filteredData = res.data.filter((request: RequestInterface) => request.StatusID === 1);
      const sortedData = filteredData.sort(
        (a: RequestInterface, b: RequestInterface) =>
          new Date(b.DateRequested || 0).getTime() - new Date(a.DateRequested || 0).getTime()
      );
      setrequest(sortedData);
    } else {
      setrequest([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };
  

  useEffect(() => {
    getRequest();
  }, []);

  return (
    <>
      {contextHolder}
      <div className="header-container">
        <Row>
          <Col span={12}>
            <h2>จัดการคำขอเบิกของ</h2>
          </Col>
          <Col span={12} style={{ textAlign: "end", alignSelf: "center" }}>
            <Space>
              <Link to="/request/create">
                <Button type="primary"  icon={<PlusOutlined />}>
                
                  สร้างข้อมูล
                </Button>
              </Link>
            </Space>
          </Col>
        </Row>
      </div>
      <Divider />

      <div className="table-container">
        <Table
          rowKey="ID"
          columns={columns}
          dataSource={request}
          style={{ width: "100%" }}
        />
      </div>

      <Modal
        title="รายละเอียดหมายเหตุ"
        visible={isModalVisible}
        onOk={() => setIsModalVisible(false)}
        onCancel={() => setIsModalVisible(false)}
        okText="ปิด"
        cancelButtonProps={{ style: { display: "none" } }}
      >
        <p>{selectedNote}</p>
      </Modal>
    </>
  );
}

export default Request;
