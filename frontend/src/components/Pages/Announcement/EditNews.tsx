import {
  Space,
  Button,
  Col,
  Row,
  Divider,
  Form,
  Input,
  Card,
  message,
  DatePicker,
  Upload,
  Select,
} from "antd";
import { useState, useEffect } from "react";
import { PlusOutlined } from "@ant-design/icons";
import { NewsInterface } from "../../../interfaces/News";
import {
  GetNewsByID,
  GetAllTags,
  GetAllAudienceGroups,
  UpdateNews,
} from "../../../services/https";
import { useNavigate, Link, useParams } from "react-router-dom";
import { TagInterface } from "../../../interfaces/Tag";
import { AudienceGroupInterface } from "../../../interfaces/Audiencegroup";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import dayjs from "dayjs";

const { Option } = Select;

function EditNews() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [messageApi, contextHolder] = message.useMessage();
  const [tags, setTags] = useState<TagInterface[]>([]);
  const [audience, setAudience] = useState<AudienceGroupInterface[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [fileList, setFileList] = useState<any[]>([]); // เก็บไฟล์รูปภาพ
  const [content, setContent] = useState<string>(""); // เนื้อหาข่าว
  const [form] = Form.useForm();

  const modules = {
    toolbar: [
      [{ header: "1" }, { header: "2" }, { font: [] }],
      [{ list: "ordered" }, { list: "bullet" }],
      ["bold", "italic", "underline"],
      ["link"],
      [{ align: [] }],
      ["image"],
      ["blockquote"],
    ],
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result as string);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleUploadChange = ({
    fileList: newFileList,
  }: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    fileList: any[];
  }) => {
    setFileList(newFileList);
  };

  const onFinish = async (values: NewsInterface) => {
    values.content = content;

    // ตรวจสอบว่า fileList มีภาพใหม่หรือไม่
    if (fileList.length > 0) {
      const file = fileList[0]?.originFileObj; // ดึง originFileObj ของภาพ
      if (file) {
        // กรณีที่เป็นภาพใหม่ (มี originFileObj)
        try {
          const base64Image = await convertToBase64(file);
          values.picture = base64Image;
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
          messageApi.error("เกิดข้อผิดพลาดในการแปลงไฟล์");
          return;
        }
      } else {
        // กรณีที่เป็นภาพเดิม (ไม่มี originFileObj)
        values.picture = fileList[0]?.url; // ใช้ URL เดิม
      }
    }

    // เรียก API เพื่ออัปเดตข้อมูล
    const res = await UpdateNews(id || "", values);
    if (res.status === "success") {
      messageApi.success("แก้ไขข้อมูลสำเร็จ");
      setTimeout(() => navigate("/news"), 2000);
    } else {
      messageApi.error("เกิดข้อผิดพลาด !");
    }
  };

  const fetchTags = async () => {
    const res = await GetAllTags();
    if (res.status === "success") {
      setTags(res.data);
    } else {
      messageApi.error("ไม่พบข้อมูลแท็ก");
    }
  };

  const fetchAudience = async () => {
    const res = await GetAllAudienceGroups();
    if (res.status === "success") {
      setAudience(res.data);
    } else {
      messageApi.error("ไม่พบข้อมูลกลุ่มเป้าหมาย");
    }
  };

  const fetchNewsByID = async (id: string) => {
    const res = await GetNewsByID(id);
    if (res.status == "success") {
      const newsData = res.data;
      form.setFieldsValue({
        title: newsData.title,
        release_date: dayjs(newsData.release_date),
        tag_id: newsData.tag?.ID,
        audiencegroup_id: newsData.audience_group?.ID,
        content: newsData.content || "",
      });
      setContent(newsData.content || "");
      setFileList(
        newsData.picture
          ? [
              {
                uid: "-1",
                name: "current-image",
                status: "done",
                url: newsData.picture,
              },
            ]
          : []
      );
    } else {
      messageApi.error("ไม่พบข้อมูลข่าว");
      setTimeout(() => navigate("/news"), 2000);
    }
  };

  useEffect(() => {
    fetchTags();
    fetchAudience();
    if (id) {
      fetchNewsByID(id);
    }
  }, [id]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
      }}
    >
      {contextHolder}
      <Card style={{ width: "100%", maxWidth: "800px" }}>
        <h2>แก้ไขข่าว</h2>
        <Divider />
        <Form
          form={form}
          name="editNewsForm"
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={() => {
            messageApi.open({
              type: "error",
              content: "กรุณากรอกข้อมูลให้ครบถ้วน !",
            });
          }}
          autoComplete="off"
        >
          <Row gutter={[16, 16]}>
            {/* Upload Picture */}
            <Col span={12}>
              <Form.Item label="ภาพข่าว" name="picture">
                <Upload
                  listType="picture-card"
                  fileList={fileList}
                  onChange={handleUploadChange}
                  beforeUpload={() => false}
                  showUploadList={{ showRemoveIcon: true }}
                  accept="image/*"
                >
                  {fileList.length === 0 && (
                    <div>
                      <PlusOutlined />
                      <div style={{ marginTop: 8 }}>อัปโหลดภาพ</div>
                    </div>
                  )}
                </Upload>
              </Form.Item>
            </Col>

            {/* Release Date */}
            <Col span={12}>
              <Form.Item
                label="วันที่เผยแพร่"
                name="release_date"
                rules={[
                  { required: true, message: "กรุณาเลือกวันที่เผยแพร่ !" },
                ]}
              >
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </Col>

            {/* Tag */}
            <Col span={12}>
              <Form.Item
                label="แท็ก"
                name="tag_id"
                rules={[{ required: true, message: "กรุณาเลือกแท็ก !" }]}
              >
                <Select allowClear>
                  {tags.map((item) => (
                    <Option value={item.ID} key={item.ID}>
                      {item?.tag_name}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            {/* Audience Group */}
            <Col span={12}>
              <Form.Item
                label="กลุ่มเป้าหมาย"
                name="audiencegroup_id"
                rules={[
                  { required: true, message: "กรุณาเลือกกลุ่มเป้าหมาย !" },
                ]}
              >
                <Select allowClear>
                  {audience.map((item) => (
                    <Option value={item.ID} key={item.ID}>
                      {item?.audiencegroup_name}
                    </Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>

            {/* Title */}
            <Col span={24}>
              <Form.Item
                label="หัวข้อข่าว"
                name="title"
                rules={[
                  {
                    required: true,
                    message: "กรุณากรอกหัวข้อข่าว !",
                  },
                  {
                    max: 100,
                    message: "หัวข้อข่าวต้องไม่เกิน 100 ตัวอักษร !",
                  },
                ]}
              >
                <Input
                  onBlur={(e) => {
                    if (e.target.value.length > 100) {
                      messageApi.open({
                        type: "error",
                        content: "หัวข้อข่าวต้องไม่เกิน 100 ตัวอักษร !",
                      });
                    }
                  }}
                />
              </Form.Item>
            </Col>

            {/* Content */}
            <Col span={24} style={{ marginBottom: "32px" }}>
              <Form.Item
                label="เนื้อหาข่าว"
                name="content"
                rules={[
                  {
                    validator: (_, value) =>
                      value
                        ? Promise.resolve()
                        : Promise.reject(new Error("กรุณากรอกเนื้อหาข่าว")),
                  },
                ]}
              >
                <ReactQuill
                  theme="snow"
                  value={content}
                  onChange={(value) => {
                    setContent(value);
                    // Trigger form validation
                    form.setFields([{ name: "content", errors: [] }]);
                  }}
                  modules={modules}
                  style={{ height: "200px" }}
                />
              </Form.Item>
            </Col>
          </Row>
          <Row justify="end">
            <Col>
              <Form.Item>
                <Space>
                  <Link to="/news">
                    <Button htmlType="button" style={{ marginRight: "10px" }}>
                      ยกเลิก
                    </Button>
                  </Link>
                  <Button
                    type="primary"
                    htmlType="submit"
                    icon={<PlusOutlined />}
                  >
                    ยืนยัน
                  </Button>
                </Space>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Card>
    </div>
  );
}

export default EditNews;
