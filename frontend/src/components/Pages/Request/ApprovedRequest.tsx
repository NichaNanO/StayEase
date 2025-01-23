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
  Modal, // ใช้ Modal แทน Drawer
} from "antd";
import type { ColumnsType } from "antd/es/table";
import {
  GetAllApprovals,
  GetAllDeletedRequests,
} from "../../../services/https/index";
import { RequestInterface } from "../../../interfaces/Request";
import { ApprovalInterface } from "../../../interfaces/Approval";
import dayjs from "dayjs";
import "./Request.css"; // เพิ่มไฟล์ CSS ที่คุณจะปรับแต่ง

function ApprovalEmployee() {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [mergedData, setMergedData] = useState<any[]>([]);
  const [messageApi, contextHolder] = message.useMessage();
  const [isModalVisible, setIsModalVisible] = useState(false);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedRecord, setSelectedRecord] = useState<any>(null);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const columns: ColumnsType<any> = [
    {
      title: "ลำดับ",
      dataIndex: "ID",
      key: "ID",
    },
    {
      title: "ผู้อนุมัติ",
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
      render: (record) => <>{record?.Type?.TypeName || "ไม่ระบุ"}</>,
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

        return (
          <Tag className="custom-tag" color={color}>
            {statusName}
          </Tag>
        );
      },
    },

    {
      title: "การจัดการ",
      render: (record) => (
        <Space>
          <Button
            onClick={() => showApprovalDetails(record)}
            color="primary"
            variant="solid"
          >
            รายละเอียดการอนุมัติ
          </Button>
        </Space>
      ),
    },
  ];

  const fetchData = async () => {
    const requestsRes = await GetAllDeletedRequests();
    const approvalsRes = await GetAllApprovals();

    if (requestsRes.status === 200 && approvalsRes.status === 200) {
      const combined = approvalsRes.data.map((approval: ApprovalInterface) => {
        const matchedRequest = requestsRes.data.find(
          (req: RequestInterface) => req.ID === approval.RequestID
        );
        return {
          ...approval,
          ...matchedRequest,
        };
      });

      setMergedData(combined);
    } else {
      setMergedData([]);
      messageApi.open({
        type: "error",
        content: "ไม่สามารถโหลดข้อมูลได้",
      });
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const showApprovalDetails = (record: any) => {
    setSelectedRecord(record);
    setIsModalVisible(true);
  };

  const closeModal = () => {
    setIsModalVisible(false);
    setSelectedRecord(null);
  };

  useEffect(() => {
    fetchData();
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
          dataSource={mergedData}
          style={{ width: "100%" }}
        />
      </div>

      {/* Modal ปรับแต่งใหม่ */}
      <Modal
        title="รายละเอียดการอนุมัติ"
        visible={isModalVisible}
        onCancel={closeModal}
        footer={null}
        width={650} // เพิ่มความกว้างของ Modal
        bodyStyle={{ padding: "20px", backgroundColor: "#f9f9f9" }} // เพิ่มการตกแต่ง background ของ body
        style={{ top: 20 }} // ขยับ Modal ให้ห่างจากด้านบน
      >
        {selectedRecord && (
          <div className="approval-details">
            <p>
              <strong>หมายเหตุการอนุมัติ:</strong>{" "}
              <span
                dangerouslySetInnerHTML={{
                  __html: selectedRecord.Notes || "ไม่มีหมายเหตุ",
                }}
              />
            </p>
            <p>
              <strong>วันที่อนุมัติ:</strong>{" "}
              {dayjs(selectedRecord.ApprovalDate).format("DD/MM/YYYY")}
            </p>
            <p>
              <strong>สถานะการอนุมัติ:</strong>{" "}
              {selectedRecord?.Status?.Status || "ไม่ระบุ"}
            </p>
            <p>
              <strong>สถานะการอนุมัติ:</strong>{" "}
              {selectedRecord?.Employee
                ? `${selectedRecord.Employee.FirstName} ${selectedRecord.Employee.LastName}`
                : "ไม่ระบุ"}
            </p>

            {/* เพิ่มปุ่มปิด modal */}
            <div className="modal-footer">
              <Button
                type="primary"
                onClick={closeModal}
                block
                style={{ width: "300px" }}
              >
                ปิด
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}

export default ApprovalEmployee;
