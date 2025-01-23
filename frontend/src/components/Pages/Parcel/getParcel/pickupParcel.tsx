import { useEffect, useState } from "react";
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
  DatePicker
} from "antd";

import { GetParcelByID, PickParcel, GetMembers, GetItemStatus} from "../../../../services/https";
import { useNavigate, Link, useParams } from "react-router-dom";

import { ParcelInterface } from "../../../../interfaces/IParcel";
import { MemberInterface } from "../../../../interfaces/Member";
import { GetItemStatusInterface } from "../../../../interfaces/IGetItemStatus";
import moment from "moment";

// import dayjs from "dayjs";

function ParcelPickup() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [messageApi, contextHolder] = message.useMessage();

    const [form] = Form.useForm();

    const [members, setMembers] = useState<MemberInterface[]>([]);
    const [getItemStatus, setGetItemStatus] = useState<GetItemStatusInterface[]>([]);

    const memberID = localStorage.getItem("memberID");

    const getParcelById = async (id: string) => {
        let res = await GetParcelByID(id);
        //console.log("Parcel Data:", res.data);
        
        if (res.status === 200) {
           // console.log("Parcel Data2:", res.data);
            // กำหนดค่า MemberPickupDate ถ้ามี หรือใช้วันที่ปัจจุบัน
            // let memberPickupDate = res.data.MemberPickupDate;

            // // ตรวจสอบว่า MemberPickupDate มีค่าและแปลงเป็น dayjs
            // if (memberPickupDate) {
            // memberPickupDate = dayjs(memberPickupDate);
            // if (!memberPickupDate.isValid()) {
            //     //console.error("Invalid MemberPickupDate:", res.data.MemberPickupDate);
            //     memberPickupDate = null; // ถ้าไม่ valid กำหนดให้เป็น null
            // }
            // } else {
            // // หากไม่มี MemberPickupDate, กำหนดให้เป็น null หรือค่าวันที่ปัจจุบัน
            // memberPickupDate = null;
            // }
            form.setFieldsValue({
                Description: res.data.Description,

                //EmployeeReceivedDate: res.data.EmployeeReceivedDate,
               //MemberPickupDate: res.data.MemberPickupDate,
               // MemberPickupDate: memberPickupDate,
                ParcelPicture:  res.data.ParcelPicture,
                Weight:  res.data.Weight,

                GetItemStatusID: 2,
                //MemberID: res.data.MemberID,
                IdentifyStatusID: res.data.IdentifyStatusID,
            });
  
          
        } else {
          messageApi.open({
            type: "error",
            content: "ไม่พบข้อมูลพัสดุ",
          });
          setTimeout(() => {
            navigate("/parcels");
          }, 2000);
        }
    };

    const getgetItemStatus = async () => {
        try {
          const res = await GetItemStatus(); // Fetch data from the API
    
          if (res.status === 200) {
            setGetItemStatus(res.data); // Set the data from the API response
          } else {
            setGetItemStatus([]);
            messageApi.error(res.data.error || "ไม่สามารถดึงข้อมูลได้");
          }
        } catch (error) {
          setGetItemStatus([]);
          messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูล");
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
    
    const onFinish = async (values: ParcelInterface) => {
        const res = await PickParcel(id, values);
        if (res.status === 200) {
          messageApi.open({
            type: "success",
            content: res.data.message,
          });
          setTimeout(() => {
            navigate("/parcels");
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
        getmembers();
        getgetItemStatus();
    }, [id]);

    return (
    <div>
      {contextHolder}
      <Card>
        <h1>รับพัสดุ</h1>
        <Divider />
        <Form
          name="basic"
          form={form}
          layout="vertical"
          onFinish={onFinish}
          autoComplete="off" // Disable form-level autocomplete
          initialValues={{
            MemberID: parseInt(memberID || "", 10),
          }}
        >
          <Row gutter={[16, 0]}>
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="วันที่รับพัสดุ"
                  name="MemberPickupDate"
                  rules={[
                    {
                      required: true,
                      message: "กรุณาเลือกวัน/เดือน/ปี รับพัสดุ !",
                    },
                  ]}
                >
                  <DatePicker style={{ width: "100%" }} 
                  placeholder="กรุณาระบุวันที่รับพัสดุ"
                  disabledDate={(current) => current && current > moment().endOf('day')}
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={24}>
                <Form.Item
                  label="รายละเอียด"
                  name="Description" // Use a less predictable name attribute
                  rules={[{ required: true, message: "กรุณากรอกรายละเอียดพัสดุ!" }]}
                >
                  
                  <Input 
                  disabled/>
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="ผู้รับพัสดุ"
                  name="MemberID"
                  rules={[
                    {
                      required: true,
                      message: "กรุณาเลือกผู้รับพัสดุ!",
                    },
                  ]}
                >
                  <Select
                    showSearch
                    //placeholder="กรุณาเลือกผู้รับพัสดุ"
                    style={{ width: "100%" }}
                    options={members.map((member) => ({
                      value: member.ID,
                      //label: member.PhoneNumber,
                      label: `${member.FirstName} ${member.LastName}`,
                    }))}
                    // disabled={selectedIdentifyStatusID === 1}
                    disabled
                    // filterOption={(input, option) =>
                    //   (option?.label ?? "").toLowerCase().includes(input.toLowerCase())
                    // }
                  />
                </Form.Item>
              </Col>
              <Col xs={24} sm={24} md={24} lg={24} xl={12}>
                <Form.Item
                  label="อัพเดทสถานะเป็น"
                  name="GetItemStatusID"
                >
                  <Select
                    style={{ width: "100%" }}
                    disabled
                    options={getItemStatus.map((getItemStatus) => ({
                      value: getItemStatus.ID,
                      label: getItemStatus.Status,
                    }))}
                    
                  />
                  
                </Form.Item>  
             </Col>       
          </Row>
          <Row justify="center">
            <Col style={{ marginTop: "40px" }}>
              <Form.Item>
                <Space>
                  <Link to="/parcels">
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

export default ParcelPickup;

