import { useEffect, useState } from "react";
import {
  Space,
  Button,
  Col,
  Row,
  Divider,
  Form,
  Input,
  InputNumber,
  Card,
  message,
  Select,
} from "antd";

import { GetParcelByID, UpdateParcel,GetIdentifyStatus, GetMembers} from "../../../../services/https";
import { useNavigate, Link, useParams } from "react-router-dom";

import { ParcelInterface } from "../../../../interfaces/IParcel";
import { IdentifyStatusInterface } from "../../../../interfaces/IIdentifyStatus";
import { MemberInterface } from "../../../../interfaces/Member";


function ParcelEdit() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [messageApi, contextHolder] = message.useMessage();

    const [form] = Form.useForm();

    const [identifyStatus, setIdentifyStatus] = useState<IdentifyStatusInterface[]>([]);
    const [members, setMembers] = useState<MemberInterface[]>([]);

    //const [parcels, setParcels] = useState<ParcelInterface[]>([]);

    const [selectedIdentifyStatusID, setSelectedIdentifyStatusID] = useState<number | undefined>(undefined);

    const handleIdentifyStatusChange = (value: number) => {
        setSelectedIdentifyStatusID(value);
      };

    const getParcelById = async (id: string) => {
        let res = await GetParcelByID(id);
        // console.log("Parcel Data:", res.data);

        if (res.status === 200) {
            //console.log("Parcel Data:", res.data);
            form.setFieldsValue({
                Description: res.data.Description,

                EmployeeReceivedDate: res.data.EmployeeReceivedDate,
                MemberPickupDate: res.data.MemberPickupDate,

                ParcelPicture:  res.data.ParcelPicture,
                Weight:  res.data.Weight,

                GetItemStatusID: res.data.GetItemStatusID,
                MemberID: res.data.MemberID,
                IdentifyStatusID: res.data.IdentifyStatusID,
            });          
        } else {
          messageApi.open({
            type: "error",
            content: "ไม่พบข้อมูลพัสดุ",
          });
          setTimeout(() => {
            navigate("/parcel");
          }, 2000);
        }
    };
      const getmembers = async () => {
        try {
          const res = await GetMembers(); // Fetch data from the API
    
          if (res.status === 200) {
            setMembers(res.data); // Set the data from the API response
          } else {
            setMembers([]);
            messageApi.error(res.data.error || "ไม่สามารถดึงข้อมูลได้");
          }
        } catch (error) {
          setMembers([]);
          messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูล");
        }
      };
      const getIdentifyStatus = async () => {
        try {
          const res = await GetIdentifyStatus(); // Fetch data from the API
    
          if (res.status === 200) {
            setIdentifyStatus(res.data); // Set the data from the API response
          } else {
            setIdentifyStatus([]);
            messageApi.error(res.data.error || "ไม่สามารถดึงข้อมูลได้");
          }
        } catch (error) {
          setIdentifyStatus([]);
          messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูล");
        }
      };

    const onFinish = async (values: ParcelInterface) => {   
        const res = await UpdateParcel(id, values);
        if (res.status === 200) {
          messageApi.open({
            type: "success",
            content: res.data.message,
          });
          setTimeout(() => {
            navigate("/parcel");
          }, 2000);
        } else {
          messageApi.open({
            type: "error",
            content: res.data.error,
          });
        }
      };

    useEffect(() => {
        if (id) {
          getParcelById(id);
        }
        getIdentifyStatus();
        getmembers();
    }, [id]);

    return (
    <div>
      {contextHolder}
      <Card>
        <h1>แก้ไขข้อมูลพัสดุ</h1>
        <Divider />
        <Form
          name="basic"
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off" // Disable form-level autocomplete
        >
          <Row gutter={[16, 0]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={24}>
                <Form.Item
                  label="รายละเอียด"
                  name="Description" // Use a less predictable name attribute
                  rules={[{ required: true, message: "กรุณากรอกรายละเอียดพัสดุ!" }]}
                >
                  <Input />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="ประเภทพัสดุ"
                  name="IdentifyStatusID"
                  rules={[
                    {
                      required: true,
                      message: "กรุณาระบุประเภทพัสดุ !",
                    },
                  ]}
                >
                  <Select
                    placeholder="กรุณาเลือกประเภทพัสดุ"
                    style={{ width: "100%" }}
                    options={identifyStatus.map((identifyStatus) => ({
                      value: identifyStatus.ID,
                      label: identifyStatus.Identify,
                    }))}
                    onChange={handleIdentifyStatusChange}
                  />
                </Form.Item>
              </Col>
              
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="ผู้รับพัสดุ"
                  name="MemberID"
                >
                  <Select
                    showSearch // เพิ่มคุณสมบัตินี้เพื่อเปิดใช้งานการพิมพ์ค้นหา
                    placeholder="กรุณาเลือกผู้รับพัสดุ" // ข้อความเริ่มต้นเมื่อไม่มีการเลือก
                    style={{ width: "100%" }}
                    options={members.map((member) => ({
                      value: member.ID,
                      label: member.PhoneNumber,
                    }))}
                    disabled={selectedIdentifyStatusID === 1} // ปิดการเลือกถ้า IdentifyStatusID = 1
                    filterOption={(input, option) =>
                      (option?.label ?? '').toLowerCase().includes(input.toLowerCase())
                    } // ฟังก์ชันนี้ช่วยให้การค้นหาทำงานโดยเปรียบเทียบข้อความที่พิมพ์กับ label
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="น้ำหนัก (Kg)"
                  name="Weight" // Use a less predictable name attribute
                  rules={[{ required: true, message: "กรุณากรอกน้ำหนัก!" }]}
                >
                  <InputNumber
                    step={0.1} // กำหนดให้เพิ่ม/ลดทีละ 0.1
                    min={0} // กำหนดค่าต่ำสุด
                    max={1000} // กำหนดค่าสูงสุด
                  />
                </Form.Item>
              </Col>           
          </Row>
          <Row justify="center">
            <Col style={{ marginTop: "40px" }}>
              <Form.Item>
                <Space>
                  <Link to="/parcel">
                    <Button htmlType="button" style={{ marginRight: "10px" , backgroundColor:"#e0dede"}}>
                      ยกเลิก
                    </Button>
                  </Link>

                  <Button
                    type="primary"
                    htmlType="submit"
                    // style={{ backgroundColor: "rgb(218, 165, 32)" }}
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

export default ParcelEdit;

