/* eslint-disable @typescript-eslint/no-unused-vars */
import { Card, Button, Row, Col, Divider, message } from "antd";
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import { GetNewsByID } from "../../../services/https/index";
import { NewsInterface } from "../../../interfaces/News";
import "./NewsDetail.css";
import "quill/dist/quill.snow.css"; // หรือ quill.bubble.css ตามที่ใช้งาน

function NewsDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [news, setNews] = useState<NewsInterface | null>(null);
  const [messageApi, contextHolder] = message.useMessage();

  const fetchNews = async (id: string) => {
    try {
      const res = await GetNewsByID(id);
      console.log(res);
      if (res.status === "success") {
        setNews(res.data);
      } else {
        messageApi.error("ไม่พบข้อมูลข่าว");
        setTimeout(() => {
          navigate("/news/list");
        }, 2000);
      }
    } catch (error) {
      messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูล");
    }
  };

  useEffect(() => {
    if (id) {
      fetchNews(id);
    }
  }, [id]);

  return (
    <div style={{ padding: "20px" }}>
      {contextHolder}
      <Card>
        {news ? (
          <>
            <Row gutter={[16, 16]}>
              <Col span={24}>
                <img
                  src={news.picture || "https://via.placeholder.com/800x400"}
                  alt={news.title}
                  style={{
                    width: "80%", // ลดขนาดภาพ
                    maxWidth: "700px", // กำหนดขนาดสูงสุดของภาพ
                    height: "auto", // ปรับความสูงตามอัตราส่วน
                    objectFit: "cover", // ให้ภาพครอบคลุมพื้นที่โดยไม่เสียสัดส่วน
                    display: "block", // เปลี่ยนเป็นบล็อกเพื่อจัดตำแหน่ง
                    marginLeft: "auto", // ให้ภาพอยู่ทางซ้าย
                    marginRight: "auto", // ให้ภาพอยู่ทางขวา
                  }}
                />
              </Col>
              <h1
                style={{
                  fontSize: "32px",
                  fontWeight: "bold",
                  marginBottom: "20px",
                }}
              >
                {news?.title}
              </h1>
              <Col span={24}>
                <div className="tag-audiance-container">
                  <div className="tag-container-detail">
                    <p>
                      <strong></strong> {news.tag?.tag_name || "ไม่ระบุ"}
                    </p>
                  </div>

                  <div className="audience-container-detail">
                    <p>
                      <strong></strong>{" "}
                      {news.audience_group?.audiencegroup_name || "ไม่ระบุ"}
                    </p>
                  </div>
                </div>

                <p>
                  <strong> </strong>{" "}
                  {dayjs(news.release_date).format("DD MMMM YYYY")}
                </p>
                <p>
                  <p>
                    <strong>ผู้เผยแพร่:</strong> {news.Employee?.FirstName}{" "}
                    {news.Employee?.LastName}
                  </p>
                </p>
              </Col>
              <Divider />
              <Col span={24}>
                <div
                  style={{
                    fontSize: "18px",
                    lineHeight: "1.6",
                    whiteSpace: "pre-wrap", // เปลี่ยนจาก pre-line เป็น pre-wrap
                  }}
                  dangerouslySetInnerHTML={{ __html: news.content ?? "" }}
                />
              </Col>
            </Row>
            <Divider />
            <Row justify="end">
              <Col>
                <Button
                  onClick={() => navigate("/dashboard")}
                  className="back-to-newslist"
                  type="primary"
                >
                  กลับไปหน้าข่าวทั้งหมด
                </Button>
              </Col>
            </Row>
          </>
        ) : (
          <p style={{ textAlign: "center" }}>กำลังโหลดข้อมูล...</p>
        )}
      </Card>
    </div>
  );
}

export default NewsDetail;
