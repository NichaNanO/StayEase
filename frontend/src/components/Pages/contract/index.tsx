import { useState, useEffect } from "react";
import { Space, Table, Button, Col, Row, Divider, message, Dropdown, Modal } from "antd";
import { PlusOutlined, EditOutlined, DeleteOutlined, DashOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { GetContracts, DeleteContractByID, ChangeContractStatus } from "../../../services/https";
import { ContractInterface } from "../../../interfaces/IContract";
import { Link, useNavigate } from "react-router-dom";
import dayjs from "dayjs"; // ใช้ dayjs เพื่อจัดการวันที่

function ContractPage() {
  const navigate = useNavigate();
  const [contracts, setContracts] = useState<ContractInterface[]>([]);
  const [messageApi, contextHolder] = message.useMessage();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedContractId, setSelectedContractId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [_pdfUrl, setPdfUrl] = useState("");

  const columns: ColumnsType<ContractInterface> = [
    {
      title: "หมายเลขสัญญา",
      dataIndex: "id",
      key: "id",
    },
    {
      title: "ชื่อผู้เช่า",
      dataIndex: ["member", "FirstName"],
      key: "member",
      render: (_text, record) => {
        if (record.member && record.member.FirstName && record.member.LastName) {
          return `${record.member.FirstName} ${record.member.LastName}`;
        }
        return "ไม่พบข้อมูล";
      },
    },
    {
      title: "หมายเลขห้องพัก",
      key: "roomName",
      render: (_text, record) => (
        <>{record.room ? record.room.RoomName : "ไม่พบข้อมูล"}</>
      ),
    },
    {
      title: "วันเริ่มต้นสัญญา",
      dataIndex: "StartDate",
      key: "StartDate",
      render: (date) => <>{dayjs(date).format("DD/MM/YYYY") || "ไม่พบข้อมูล"}</>,
    },
    {
      title: "วันสิ้นสุดสัญญา",
      dataIndex: "EndDate",
      key: "EndDate",
      render: (date) => <>{dayjs(date).format("DD/MM/YYYY") || "ไม่พบข้อมูล"}</>,
    },
    {
      title: "สถานะ",
      render: (_text, record) => (
        <>{record.status ? record.status.Status : "ไม่พบข้อมูล"}</>
      ),
    },
    {
      title: "ดูสัญญา",
      key: "viewPdf",
      render: (record) => {
        const pdfUrl = `https://api.stay-ease.online/upload/contracts/contract_${record.id}.pdf`; // ระบุ URL ของ PDF ให้ตรงกับ Backend
        const handleViewPDF = () => {
          window.open(pdfUrl, "_blank"); // เปิดไฟล์ PDF ในแท็บใหม่
        };
    
        return (
          <Button type="primary" onClick={handleViewPDF}>
            ดู PDF
          </Button>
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
                onClick: () => navigate(`/contract/edit/${record.id}`),
              },
              {
                label: "ลบข้อมูล",
                key: "2",
                icon: <DeleteOutlined />,
                onClick: () => showDeleteConfirmModal(record.id),
                danger: true,
              },
              {
                label: "เปลี่ยนสถานะ",
                key: "3",
                icon: <EditOutlined />,
                onClick: () => handleChangeStatus(record),
              },
            ],
          }}
        >
          <Button type="primary" icon={<DashOutlined />} size={"small"} />
        </Dropdown>
      ),
    },
  ];

  const showDeleteConfirmModal = (id: string) => {
    setSelectedContractId(id);
    setIsModalVisible(true);
  };

  const handleDeleteContract = async () => {
    if (selectedContractId) {
      try {
        const res = await DeleteContractByID(selectedContractId);
        if (res.status === 200) {
          messageApi.success("ลบข้อมูลสำเร็จ");
          await getContracts(); // Refresh the list after deleting a contract
        } else {
          messageApi.error(res.data.error || "ไม่สามารถลบข้อมูลได้");
        }
      } catch (error) {
        messageApi.error("เกิดข้อผิดพลาดในการลบข้อมูล");
      } finally {
        setIsModalVisible(false);
        setSelectedContractId(null);
      }
    }
  };
  const handleChangeStatus = async (contract: ContractInterface) => {
    console.log("Contract Data: ", contract); // Log ข้อมูลที่ได้รับ
  
    if (!contract.id || contract.status_id === undefined) {
      const errorMessage = "ข้อมูลไม่ครบถ้วน โปรดตรวจสอบอีกครั้ง";
      messageApi.error(errorMessage);
      console.error(errorMessage); // log ข้อความในกรณีข้อมูลไม่ครบ
      return;
    }
  
    const newStatus = contract.status_id === 1 ? 2 : 1; // ตัวอย่างการสลับสถานะ
    console.log("Changing status for contract ID: ", contract.id, " to ", newStatus);
  
    try {
      const res = await ChangeContractStatus(String(contract.id), newStatus);
      if (res.status === 200) {
        messageApi.success("เปลี่ยนสถานะสำเร็จ");
        await getContracts(); // อัปเดตตาราง
      } else {
        messageApi.error(res.data.error || "ไม่สามารถเปลี่ยนสถานะได้");
      }
    } catch (error) {
      messageApi.error("เกิดข้อผิดพลาดในการเปลี่ยนสถานะ");
      console.error("Error: ", error);
    }
  };
  
  const getContracts = async () => {
    setLoading(true);
    try {
      const res = await GetContracts();
      console.log("Contracts Data: ", res.data); // ตรวจสอบข้อมูลที่ได้รับ
      if (res.status === 200 && Array.isArray(res.data)) {
        setContracts(res.data);
      } else {
        setContracts([]); // ตั้งค่า contracts ให้เป็นอาเรย์ว่างในกรณีข้อมูลไม่ถูกต้อง
      }
    } catch (error: any) {
      setContracts([]); // ตั้งค่า contracts ให้เป็นอาเรย์ว่างเมื่อเกิดข้อผิดพลาด
      messageApi.error(
        error.response?.data?.message || "เกิดข้อผิดพลาดในการเชื่อมต่อกับเซิร์ฟเวอร์"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getContracts();
    setPdfUrl("https://api.stay-ease.online/uploads/contracts/contract_1.pdf");
  }, []);

  return (
    <>
      {contextHolder}
      <Row>
        <Col span={12}>
          <h2>ข้อมูลสัญญา</h2>
        </Col>

        <Col span={12} style={{ textAlign: "end", alignSelf: "center" }}>
          <Space>
            <Link to="/contract/create">
              <Button
                type="primary"
                icon={<PlusOutlined />}
                style={{ backgroundColor: "rgb(218, 165, 32)" }}
              >
                สร้างสัญญา
              </Button>
            </Link>
          </Space>
        </Col>
      </Row>

      <Divider />

      <div style={{ marginTop: 20 }}>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={contracts}
          loading={loading}
          pagination={{ pageSize: 6 }}
          style={{ width: "100%", overflowX: "auto" }}
          locale={{ emptyText: "ไม่มีข้อมูลสัญญา" }} // ข้อความเมื่อไม่มีข้อมูล
        />
      </div>

      <Modal
        title="ยืนยันการลบ"
        visible={isModalVisible}
        onOk={handleDeleteContract}
        onCancel={() => setIsModalVisible(false)}
        okText="ลบ"
        cancelText="ยกเลิก"
        okType="danger"
      >
        <p>
          คุณแน่ใจหรือไม่ว่าต้องการลบข้อมูลสัญญาหมายเลข{" "}
          <strong>{selectedContractId}</strong> นี้?
        </p>
      </Modal>
    </>
  );
}

export default ContractPage;
