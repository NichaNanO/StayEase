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
  InputNumber,
  Select,
} from "antd";
import { useState, useEffect } from "react";
import { PlusOutlined } from "@ant-design/icons";
import { RequestInterface } from "../../../interfaces/Request";
import {
  GetRequestById,
  GetAllTypes,
  UpdateRequestById,
} from "../../../services/https/index";
import { useNavigate, Link, useParams } from "react-router-dom";
import { TypeInterface } from "../../../interfaces/Type";
import dayjs from "dayjs";

function UpdateRequest() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [messageApi, contextHolder] = message.useMessage();
  const [type, setType] = useState<TypeInterface[]>([]);
  const [form] = Form.useForm();

  // ฟังก์ชันดึงประเภท
  const onGetType = async () => {
    const res = await GetAllTypes();
    if (res.status == 200) {
      setType(res.data);
    } else {
      messageApi.error("ไม่พบประเภท");
      setTimeout(() => navigate("/request"), 2000);
    }
  };

  // ฟังก์ชันดึงข้อมูลคำขอเบิก
  const GetRequestbyId = async (id: string) => {
    const res = await GetRequestById(id);
    if (res.status == 200) {
      form.setFieldsValue({
        ItemName: res.data.ItemName,
        Quantity: res.data.Quantity,
        Note: res.data.Note,
        TypeID: res.data.Type?.ID,
      });
    } else {
      messageApi.open({
        type: "error",
        content: "ไม่พบข้อมูลผู้ใช้",
      });
      setTimeout(() => {
        navigate("/request");
      }, 2000);
    }
  };

  const onFinish = async (values: RequestInterface) => {
    const payload = {
      ...values,
    };
    const res = await UpdateRequestById(id || "", payload);
    if (res.status == 200) {
      messageApi.open({
        type: "success",

        content: res.data.message,
      });

      setTimeout(() => {
        navigate("/request");
      }, 2000);
    } else {
      messageApi.open({
        type: "error",

        content: res.data.error,
      });
    }
  };

  useEffect(() => {
    onGetType();
    GetRequestbyId(id || ""); //id ที่ใช้ในคำสั่ง อาจมีค่าเป็น undefined ได้

  }, []);

  return (
    <div>
      {contextHolder}
      <Card>
        <h2>เพิ่มข้อมูลคำขอเบิกของ</h2>
        <Divider />
        <Form
          form={form}
          name="basic"
          layout="vertical"
          onFinish={onFinish}
          onFinishFailed={() => {
            messageApi.open({
              type: "error",
              content: "กรุณากรอกข้อมูลให้ครบถ้วน !",
            });
          }}
          autoComplete="off"
          initialValues={{ date_requested: dayjs() }}
        >
          <Row gutter={[16, 0]}>
            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
            <Form.Item
                label="ชื่อสิ่งของ"
                name="ItemName"
                rules={[
                  {
                    required: true,
                    message: "กรุณากรอกชื่อสิ่งของ !",
                  },
                  {
                    max: 20,
                    message: "ชื่อสิ่งของต้องไม่เกิน 20 ตัวอักษร !",
                  },
                ]}
              >
                <Input
                  onBlur={(e) => {
                    if (e.target.value.length > 20) {
                      messageApi.open({
                        type: "error",
                        content: "ชื่อสิ่งของต้องไม่เกิน 20 ตัวอักษร !",
                      });
                    }
                  }}
                />
              </Form.Item>
            </Col>

            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
              <Form.Item
                label="จำนวน"
                name="Quantity"
                rules={[{ required: true, message: "กรุณากรอกจำนวน !" }]}
              >
                <InputNumber min={1} style={{ width: "100%" }} />
              </Form.Item>
            </Col>

            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
              <Form.Item
                label="หมายเหตุ"
                name="Note"
                rules={[{ required: true, message: "กรุณาเขียนหมายเหตุ !" }]}
              >
                <Input.TextArea />
              </Form.Item>
            </Col>

            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
              <Form.Item
                label="วันที่ขอ"
                name="DateRequested"
                rules={[
                  {
                    required: true,
                    message: "กรุณาเลือกวันที่ขอ !",
                  },
                ]}
                initialValue={dayjs()}
              >
                <DatePicker style={{ width: "100%" }} />
              </Form.Item>
            </Col>

            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
              <Form.Item
                label="ประเภท"
                name="TypeID"
                rules={[{ required: true, message: "กรุณาเลือกประเภท !" }]}
              >
                <Select
                  placeholder="กรุณาเลือกประเภท"
                  style={{ width: "100%" }}
                >
                  {type?.map((item) => (
                    <Select.Option key={item.ID} value={item.ID}>
                      {item.TypeName}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
          </Row>

          <Row justify="end">
            <Col style={{ marginTop: "40px" }}>
              <Form.Item>
                <Space>
                  <Link to="/request">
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

export default UpdateRequest;
