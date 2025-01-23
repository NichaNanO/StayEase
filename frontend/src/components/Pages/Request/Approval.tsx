import { useState, useEffect } from "react";
import {
  Space,
  Table,
  Button,
  Col,
  Row,
  Divider,
  message,
  Tag,
  Modal,
} from "antd";
import { DeleteOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import {
  GetAllRequests,
  DeleteRequestById,
} from "../../../services/https/index";
import { RequestInterface } from "../../../interfaces/Request";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import "./Request.css";

function Approval() {
  const navigate = useNavigate();
  const [request, setRequest] = useState<RequestInterface[]>([]);
  const [messageApi, contextHolder] = message.useMessage();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedNote, setSelectedNote] = useState<string>("");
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
      render: (record) => (
        <>
          {record.Employee?.FirstName && record.Employee?.LastName
            ? `${record.Employee.FirstName} ${record.Employee.LastName}`
            : "ไม่ระบุ"}
        </>
      ),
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
      key: "ApprovalDate",
      render: (record) => (
        <>{dayjs(record.date_requested).format("DD/MM/YYYY")}</>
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
          case 1: // Pending
            color = "gold";
            break;
          case 2: // Approved
            color = "green";
            break;
          case 3: // Rejected
            color = "red";
            break;
          default:
            color = "default";
        }

        return (
          <Tag className="custom-tag" color={color}>
            {statusName}
          </Tag>
        );
      },
    },

    {
      title: "หมายเหตุ",
      dataIndex: "Note",
      key: "Note",
      render: (_text, record) => (
        <Button
          className="note-request"
          type="primary"
          onClick={() => handleViewNote(record.Note || "ไม่มีหมายเหตุ")}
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
            type="primary"
            onClick={() => navigate(`/approval/create/${record.ID}`)}
          >
            อนุมัติ
          </Button>

          {myId !== record?.ID && (
            <Button
              danger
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

  const handleViewNote = (note: string) => {
    setSelectedNote(note);
    setModalVisible(true); // เปิด Modal
  };

  const handleDeleteRequest = (id: string) => {
    Modal.confirm({
      title: "ยืนยันการลบ",
      content: "คุณแน่ใจหรือไม่ว่าต้องการลบคำขอนี้?",
      okText: "ยืนยัน",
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
    });
  };

  const getRequest = async () => {
    const res = await GetAllRequests();
    if (res.status == 200) {
      setRequest(res.data);
    } else {
      setRequest([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  useEffect(() => {
    getRequest();
    localStorage.setItem("badge", (0).toString());
  }, []);

  return (
    <>
      {contextHolder}
      <div className="header-container">
        <Row>
          <Col span={12}>
            <h2>จัดการคำขอเบิกของ</h2>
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

      {/* Modal สำหรับแสดงหมายเหตุ */}
      <Modal
        title="รายละเอียดหมายเหตุ"
        visible={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
      >
        <p>{selectedNote}</p>
      </Modal>
    </>
  );
}

export default Approval;
