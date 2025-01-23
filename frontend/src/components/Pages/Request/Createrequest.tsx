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
import { CreateRequest, GetAllTypes } from "../../../services/https/index";
import { useNavigate, Link } from "react-router-dom";
import { TypeInterface } from "../../../interfaces/Type";
import dayjs from "dayjs";

function RequestCreate() {
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const [type, setType] = useState<TypeInterface[]>([]);
  const pendingStatusId = 1; // กำหนดสถานะเริ่มต้นเป็น "pending"

  const onGetType = async () => {
    const res = await GetAllTypes();
    if (res.status === 200) {
      setType(res.data);
    } else {
      messageApi.open({
        type: "error",
        content: "ไม่พบประเภท",
      });
      setTimeout(() => {
        navigate("/request");
      }, 2000);
    }
  };

  const onFinish = async (values: RequestInterface) => {
    const employeeID = localStorage.getItem("employeeID"); // ดึง employeeID จาก localStorage
    if (!employeeID) {
      messageApi.open({
        type: "error",
        content: "ไม่พบข้อมูลผู้ใช้งาน",
      });
      return;
    }

    const requestData = {
      ...values,
      StatusID: pendingStatusId,
      EmployeeID: parseInt(employeeID), // เพิ่ม EmployeeID จาก localStorage
    };

    const res = await CreateRequest(requestData);
    if (res.status === 201) {
      messageApi.open({
        type: "success",
        content: "เพิ่มข้อมูลสำเร็จ",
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
  }, []);

  return (
    <div>
      {contextHolder}

      <Card>
        <h2>เพิ่มข้อมูลคำขอเบิกของ</h2>

        <Divider />

        <Form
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
        >
          <Row gutter={[16, 0]}>
            {/* ItemName */}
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

            {/* Quantity */}
            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
              <Form.Item
                label="จำนวน"
                name="Quantity"
                rules={[
                  {
                    required: true,
                    message: "กรุณากรอกจำนวน !",
                  },
                ]}
              >
                <InputNumber min={1} style={{ width: "100%" }} />
              </Form.Item>
            </Col>

            {/* Note */}
            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
              <Form.Item
                label="หมายเหตุ"
                name="Note"
                rules={[
                  {
                    required: true,
                    message: "กรุณาเขียนหมายเหตุ !",
                  },
                ]}
              >
                <Input.TextArea />
              </Form.Item>
            </Col>

            {/* DateRequested */}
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

            {/* TypeID */}
            <Col xs={24} sm={24} md={24} lg={24} xl={12}>
              <Form.Item
                label="ประเภท"
                name="TypeID"
                rules={[
                  {
                    required: true,
                    message: "กรุณาเลือกประเภท !",
                  },
                ]}
              >
                <Select defaultValue="" style={{ width: "100%" }}>
                  {type?.map((item) => (
                    <Select.Option key={item?.ID} value={item?.ID}>
                      {item?.TypeName}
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

export default RequestCreate;
