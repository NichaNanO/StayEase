import { useState, useEffect } from "react";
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
  Select,
  DatePicker,
  Upload,
  UploadProps,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { NewsInterface } from "../../../interfaces/News";
import { TagInterface } from "../../../interfaces/Tag";
import { AudienceGroupInterface } from "../../../interfaces/Audiencegroup";
import {
  CreateNews,
  GetAllAudienceGroups,
  GetAllTags,
} from "../../../services/https";
import { Link, useNavigate } from "react-router-dom";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css"; // ใช้ธีม Snow ของ ReactQuill

const { Option } = Select;

function NewsCreate() {
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const [tags, setTags] = useState<TagInterface[]>([]);
  const [audience, setAudience] = useState<AudienceGroupInterface[]>([]);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [fileList, setFileList] = useState<any[]>([]); // ใช้เก็บข้อมูลไฟล์ที่อัปโหลด
  const [content, setContent] = useState<string>(""); // ใช้จัดการค่าของ ReactQuill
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

  const handleUploadChange: UploadProps["onChange"] = ({
    fileList: newFileList,
  }) => {
    setFileList(newFileList);
  };

  const onFinish = async (values: NewsInterface) => {
    // แทรกเนื้อหา ReactQuill เข้ากับ values
    values.content = content;

    // ดึง employeeID จาก localStorage
  const employeeID = localStorage.getItem("employeeID");
  if (!employeeID) {
    messageApi.open({
      type: "error",
      content: "ไม่พบข้อมูล Employee ID ในระบบ",
    });
    return;
  }
  values.EmployeeID = parseInt(employeeID, 10); // แปลงเป็นตัวเลข

    if (fileList.length > 0) {
      const file = fileList[0].originFileObj;
      try {
        const base64Image = await convertToBase64(file);
        values.picture = base64Image;
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
      } catch (error) {
        messageApi.open({
          type: "error",
          content: "เกิดข้อผิดพลาดในการแปลงไฟล์",
        });
        return;
      }
    }

    const res = await CreateNews(values);
    console.log(res);
    if (res.status == "success") {
      messageApi.open({
        type: "success",
        content: "บันทึกข้อมูลสำเร็จ",
      });
      setTimeout(() => navigate("/news"), 2000);
    } else {
      messageApi.open({
        type: "error",
        content: "เกิดข้อผิดพลาด !",
      });
    }
  };

  const fetchTags = async () => {
    const res = await GetAllTags();
    if (res.status) {
      setTags(res.data);
    }
  };

  const fetchAudience = async () => {
    const res = await GetAllAudienceGroups();
    if (res.status) {
      setAudience(res.data);
    }
  };

  useEffect(() => {
    fetchTags();
    fetchAudience();
  }, []);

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
        <h2>เพิ่มข้อมูลข่าว</h2>
        <Divider />
        <Form
          name="newsForm"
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
              <Form.Item
                label="ภาพข่าว"
                name="picture"
                rules={[
                  {
                    required: true,
                    message: "กรุณาอัปโหลดภาพข่าว !",
                    validator: () => {
                      if (fileList.length === 0) {
                        return Promise.reject(
                          new Error("กรุณาอัปโหลดภาพข่าว !")
                        );
                      }
                      return Promise.resolve();
                    },
                  },
                ]}
              >
                <Upload
                  listType="picture-card"
                  fileList={fileList}
                  onChange={handleUploadChange}
                  beforeUpload={() => false}
                  showUploadList={{ showRemoveIcon: true }}
                  accept="image/*"
                >
                  <div>
                    <PlusOutlined />
                    <div style={{ marginTop: 8 }}>อัปโหลดภาพ</div>
                  </div>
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

export default NewsCreate;
