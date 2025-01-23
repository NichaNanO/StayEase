import { useState, useEffect } from "react";
import { Space, Table, Button, Col, Row, Divider, message, Modal } from "antd";
import {
  PlusOutlined,
  DeleteOutlined,
  EditOutlined,
  ProfileOutlined,
} from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { GetAllNews, DeleteNews } from "../../../services/https/index";
import { NewsInterface } from "../../../interfaces/News";
import { Link, useNavigate } from "react-router-dom";
import dayjs from "dayjs";
// import "./News.css";

function NewsManagement() {
  const navigate = useNavigate();
  const [news, setNews] = useState<NewsInterface[]>([]);
  const [messageApi, contextHolder] = message.useMessage();
  const columns: ColumnsType<NewsInterface> = [
    {
      title: "ลำดับ",
      dataIndex: "ID",
      key: "id",
    },
    {
      title: "รูปภาพ",
      key: "picture",
      render: (record) => (
        <img
          src={record.picture}
          alt={record.title}
          style={{ width: "100px", height: "auto", objectFit: "cover" }}
        />
      ),
    },
    {
      title: "หัวข้อข่าว",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "วันที่เผยแพร่",
      key: "release_date",
      render: (record) => (
        <>{dayjs(record.release_date).format("DD/MM/YYYY")}</>
      ),
    },
    {
      title: "แท็ก",
      key: "tag_id",
      render: (record) => (
        <>{record?.tag_id ? record.tag?.tag_name : "ไม่ระบุ"}</>
      ),
    },
    {
      title: "กลุ่มเป้าหมาย",
      key: "audiencegroup_id",
      render: (record) => (
        <>
          {record?.audiencegroup_id
            ? record.audience_group?.audiencegroup_name
            : "ไม่ระบุ"}
        </>
      ),
    },
    {
      title: "การจัดการ",
      render: (record) => (
        <Space>
          <Button
            type="primary"
            icon={<ProfileOutlined />}
            onClick={() => navigate(`/news/detail/${record.ID}`)}
          >
            เพิ่มเติม
          </Button>
          {/* ปุ่ม Edit */}
          <Button
            type="primary"
            icon={<EditOutlined />}
            onClick={() => navigate(`/news/edit/${record.ID}`)}
          >
            แก้ไข
          </Button>

          <Button
            danger
            icon={<DeleteOutlined />}
            onClick={() => handleDeleteNews(record.ID)}
          >
            ลบ
          </Button>
        </Space>
      ),
    },
  ];

  // const handleDeleteNews = async (id: number) => {
  //   const res = await DeleteNews(id.toString());
  //   console.log("DeleteNews", res)
  //   console.log("DeleteNews res.status", res.status)
  //   if (res.status == "success") {
  //     messageApi.open({
  //       type: "success",
  //       content: res.data.message,
  //     });
  //     await getNews();
  //   } else {
  //     messageApi.open({
  //       type: "error",
  //       content: res.data.error,
  //     });
  //   }
  // };

  const handleDeleteNews = (id: number) => {
    Modal.confirm({
      title: "ยืนยันการลบ",
      content: "คุณแน่ใจหรือไม่ว่าต้องการลบข่าวนี้?",
      okText: "ยืนยัน",
      cancelText: "ยกเลิก",
      onOk: async () => {
        try {
          const res = await DeleteNews(id.toString());
          console.log("Response from DeleteNews:", res);
          if (res.status === "success") {
            messageApi.open({
              type: "success",
              content: res.message || "ลบข้อมูลสำเร็จ",
            });
            await getNews();
          } else {
            messageApi.open({
              type: "error",
              content: res.message || "เกิดข้อผิดพลาดในการลบข่าว",
            });
          }
        } catch (error) {
          console.error("Error in handleDeleteNews:", error);
          messageApi.open({
            type: "error",
            content: "เกิดข้อผิดพลาดที่ไม่คาดคิด",
          });
        }
      },
    });
  };

  const getNews = async () => {
    const res = await GetAllNews();
    console.log(res);
    console.log(res.data);
    if (res.status == "success") {
      setNews(res.data);
    } else {
      setNews([]);
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  useEffect(() => {
    getNews();
  }, []);

  return (
    <>
      {contextHolder}
      <div className="header-container" style={{ margin: "15px" }}>
        <Row>
          <Col span={12}>
            <h2>จัดการข่าว</h2>
          </Col>

          <Col span={12} style={{ textAlign: "end", alignSelf: "center" }}>
            <Space>
              <Link to="/news/create">
                <Button type="primary" icon={<PlusOutlined />}>
                  สร้างข่าว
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
          dataSource={news}
          style={{ width: "100%" }}
        />
      </div>
    </>
  );
}

export default NewsManagement;
