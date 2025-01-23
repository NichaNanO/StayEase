import { useState, useEffect } from "react";
import {
  Button,
  Col,
  Row,
  message,
  Card,
  Typography,
  Select,
} from "antd";
import {
  GetAllNews,
  GetAllTags,
  GetAllAudienceGroups,
} from "../../../services/https/index";
import { NewsInterface } from "../../../interfaces/News";
import { TagInterface } from "../../../interfaces/Tag";
import { AudienceGroupInterface } from "../../../interfaces/Audiencegroup";
import { useNavigate } from "react-router-dom";
import dayjs from "dayjs";
import "../Announcement/NewsList.css";

const { Option } = Select;

function NewsManagement() {
  const navigate = useNavigate();
  const [news, setNews] = useState<NewsInterface[]>([]); // เก็บข้อมูลข่าวทั้งหมด
  const [tags, setTags] = useState<TagInterface[]>([]); // เก็บข้อมูล tag
  const [audience, setAudience] = useState<AudienceGroupInterface[]>([]); // เก็บข้อมูล audience group
  const [filteredNews, setFilteredNews] = useState<NewsInterface[]>([]); // เก็บข่าวที่ผ่านการกรอง
  const [selectedTag, setSelectedTag] = useState<string | null>(null); // เก็บ tag ที่เลือก
  const [selectedAudience, setSelectedAudience] = useState<string | null>(null); // เก็บ audience group ที่เลือก
  const [messageApi, contextHolder] = message.useMessage();

  const getNews = async () => {
    const res = await GetAllNews();
    console.log(res)
    if (res.status === "success") {
      setNews(res.data); // ตั้งค่าให้ข่าวทั้งหมด
      setFilteredNews(res.data); // เริ่มต้นด้วยการแสดงผลข่าวทั้งหมด
    } else {
      setNews([]); // ถ้าเกิดข้อผิดพลาดให้เคลียร์ข้อมูลข่าว
      setFilteredNews([]); // เคลียร์ข่าวที่กรองแล้ว
      messageApi.open({
        type: "error",
        content: res.data.error,
      });
    }
  };

  const fetchTags = async () => {
    const res = await GetAllTags();
    if (res.status) {
      setTags(res.data); // ตั้งค่า tag ที่ได้จาก API
    }
  };

  const fetchAudience = async () => {
    const res = await GetAllAudienceGroups();
    if (res.status) {
      setAudience(res.data); // ตั้งค่า audience group ที่ได้จาก API
    }
  };

  const handleFilter = () => {
    let filtered = news;
    if (selectedTag) {
      // แปลง selectedTag ให้เป็น number ก่อนการเปรียบเทียบ
      filtered = filtered.filter((item) => item.tag_id === Number(selectedTag));
    }
    if (selectedAudience) {
        filtered = filtered.filter((item) => item.audiencegroup_id === Number(selectedAudience));
    }
    setFilteredNews(filtered);
  };

  useEffect(() => {
    getNews(); // ดึงข้อมูลข่าวทั้งหมด
    fetchTags(); // ดึงข้อมูล tag
    fetchAudience(); // ดึงข้อมูล audience group
  }, []);

  useEffect(() => {
    handleFilter(); // เรียกใช้ฟังก์ชันกรองเมื่อค่าของ selectedTag หรือ selectedAudience เปลี่ยน
  }, [selectedTag, selectedAudience]);

  return (
    <>
      {contextHolder}
      <div className="header-container-list">
        <Row>
          <Col span={24} className="header-content">
            <h2>ข่าวสารและประกาศล่าสุด</h2>
          </Col>
        </Row>
      </div>

      <div className="grid-container">
        {/* Section Filter */}
      <Row gutter={[16, 16]} className="filter-row" >
        <Col>
          <Select
            placeholder="เลือก Tag"
            allowClear
            style={{ width: 200 }}
            onChange={(value) => setSelectedTag(value || null)} // เมื่อเลือก tag จะอัปเดต selectedTag
          >
            {tags.map((tag) => (
              <Option key={tag.ID} value={tag.ID}>
                {tag.tag_name}
              </Option>
            ))}
          </Select>
        </Col>
        <Col>
          <Select
            placeholder="เลือก Audience"
            allowClear
            style={{ width: 200 }}
            onChange={(value) => setSelectedAudience(value || null)} // เมื่อเลือก audience จะอัปเดต selectedAudience
          >
            {audience.map((group) => (
              <Option key={group.ID} value={group.ID}>
                {group.audiencegroup_name}
              </Option>
            ))}
          </Select>
        </Col>
      </Row>
        <Row gutter={[16, 16]}>
          {filteredNews.map((item) => (
            <Col xs={24} sm={24} md={12} lg={8} key={item.ID}>
              <Card
                hoverable
                className="news-card"
                onClick={() => navigate(`/news/detail/${item.ID}`)} // ใช้ backticks เพื่อสร้าง URL ที่ถูกต้อง
              >
                <img
                  alt={item.title}
                  src={item.picture}
                  className="news-image"
                />
                <div className="news-content">
                  <Row gutter={[16, 0]} className="news-meta-row">
                    <Col>
                      <div className="tag-container">
                        {item.tag_id ? item.tag?.tag_name : "ไม่ระบุ"}
                      </div>
                    </Col>
                    <Col>
                      <div className="audience-container">
                        {item.audiencegroup_id
                          ? item.audience_group?.audiencegroup_name
                          : "ไม่ระบุ"}
                      </div>
                    </Col>
                  </Row>

                  <Typography.Title level={4} className="news-title">
                    {item.title}
                  </Typography.Title>
                  <Typography.Text className="news-date">
                    {dayjs(item.release_date).format("DD MMMM YYYY")}
                  </Typography.Text>
                  <Typography.Paragraph className="news-summary">
                    <span
                      dangerouslySetInnerHTML={{
                        __html: item.content
                          ? item.content
                          : "ไม่มีข้อมูลเพิ่มเติม",
                      }}
                    />
                  </Typography.Paragraph>

                  <Button type="primary" className="news-button">
                    อ่านเพิ่มเติม
                  </Button>
                </div>
              </Card>
            </Col>
          ))}
        </Row>
      </div>
    </>
  );
}

export default NewsManagement;
