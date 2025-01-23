import { useState, useEffect } from "react";
import { Space, Card, Button, Col, Row, Divider, message, Dropdown, Modal , Form , Input , Pagination} from "antd";
import { UserAddOutlined , DeleteOutlined, EditOutlined , UserOutlined , KeyOutlined , SettingOutlined , MailOutlined , IdcardOutlined , PhoneOutlined , InboxOutlined , ManOutlined , WomanOutlined , QuestionOutlined} from "@ant-design/icons";
import { GetMembers, DeleteMemberByID , resetPasswordMember} from "../../../services/https/index";
import { MemberInterface } from "../../../interfaces/Member";
import { Link, useNavigate } from "react-router-dom";

export default function Member() {
  const navigate = useNavigate();
  const [members, setMembers] = useState<MemberInterface[]>([]);
  const [messageApi, contextHolder] = message.useMessage();
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);

  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 4;

  const paginatedMember = members.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const showDeleteConfirmModal = (id: string) => {
    setSelectedMemberId(id);
    setIsModalVisible(true);
  };

  const handleDeleteMember = async () => {
    if (selectedMemberId) {
      try {
        const res = await DeleteMemberByID(selectedMemberId);
        if (res.status === 200) {
          messageApi.success("ลบข้อมูลสำเร็จ");
          await getMembers(); // Refresh the list after deleting a member
        } else {
          messageApi.error(res.data.error || "ไม่สามารถลบข้อมูลได้");
        }
      } catch (error) {
        messageApi.error("เกิดข้อผิดพลาดในการลบข้อมูล");
      } finally {
        setIsModalVisible(false);
        setSelectedMemberId(null);
        setCurrentPage(1);
      }
    }
  };

  const getMembers = async () => {
    try {
      const res = await GetMembers(); // Fetch data from the API

      if (res.status === 200) {
        setMembers(res.data); // Set the data from the API response
      } else {
        messageApi.error(res.data.error || "ไม่สามารถดึงข้อมูลได้");
      }
    } catch (error) {
      messageApi.error("เกิดข้อผิดพลาดในการดึงข้อมูล");
    }
  };

  useEffect(() => {
    getMembers();
  }, []);

  const [isModalOpenResetPassword, setIsModalOpenResetPassword] = useState(false);
  const [user , setUserID] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formReset] = Form.useForm();
  
  const showModalResetPassword =  async (id: string) => {
    setUserID(id);
    setIsModalOpenResetPassword(true);
  };

  const handleCancelResetPassword = () => {
      formReset.resetFields();
      setIsModalOpenResetPassword(false);
      setIsSubmitting(false);
  };

  const onFinishResetPassword = async (values: { NewPassword: string; ConfirmPassword: string }) => {
    setIsSubmitting(true)

    const payload = {
      new_password: values.NewPassword,
      confirm_password: values.ConfirmPassword,
    };

    try {
      const res = await resetPasswordMember(user || "", payload); 
      if (res.status === 200) {
        messageApi.open({
          type: "success",
          content: res.data.message || "เปลี่ยนรหัสผ่านสำเร็จ",
        });
      } else {
        messageApi.open({
          type: "error",
          content: res.data.error || "เกิดข้อผิดพลาดในการเปลี่ยนรหัสผ่าน",
        });
      }
      if(res.status === 400){
        formReset.resetFields();
        setIsSubmitting(false);
      }
    } catch (error) {
      messageApi.open({
        type: "error",
        content: "เกิดข้อผิดพลาดในการเชื่อมต่อกับเซิร์ฟเวอร์",
      });
    } finally {
      formReset.resetFields();
      setIsModalOpenResetPassword(false);
    }
  };

  const handleNewPasswordChange = () => {
    setIsSubmitting(false); 
  };

  const handleConfirmPasswordChange = () => {
    setIsSubmitting(false); 
  };

  const getIconGender = (GenderID: number) => {
    switch (GenderID) {
      case 1:
        return <ManOutlined style={{ fontSize: '40px' , marginLeft: '4px' }} />;
      case 2:
        return <WomanOutlined style={{ fontSize: '40px' , marginLeft: '4px' }} />;
      default:
        return <QuestionOutlined style={{ fontSize: '40px' , marginLeft: '6px'}} />;
    }
  }

  const formatPhoneNumber = (phoneNumber: string): string => {
    const cleaned = phoneNumber.replace(/\D/g, '');

    if (cleaned.length !== 10) {
      return phoneNumber || "ไม่มีข้อมูล";
    }
    
    return `${cleaned.slice(0,3)}-${cleaned.slice(3,6)}-${cleaned.slice(6)}`;
  };

  const formatNationalID = (nationalID: string): string => {
    const cleaned = nationalID.replace(/\D/g, '');

    if (cleaned.length !== 13) {
      return nationalID || "ไม่มีข้อมูล";
    }
    
    return `${cleaned.slice(0,1)}-${cleaned.slice(1,5)}-${cleaned.slice(5,10)}-${cleaned.slice(10,12)}-${cleaned.slice(12)}`;
  };

  return (
    <>
      {contextHolder}
      <Card className="card-room">
      <Row>
        <Col xl={12} style={{ textAlign: "left" }} >
          <span style={{fontSize: "24px" , fontWeight: "bold"}}>ข้อมูลสมาชิก</span>
        </Col>

        <Col span={12} style={{ textAlign: "end", alignSelf: "center" }}>
          <Space>
            <Link to="/member/create">
              <Button type="primary" icon={<UserAddOutlined />} style={{ backgroundColor: "rgb(218, 165, 32)" }}>
                สมัครสมาชิก
              </Button>
            </Link>
          </Space>
        </Col>

      </Row>

      <Divider />

      <div style={{ height: "580px"}}>
        <Row gutter={[12,12]}> 
            {paginatedMember.length > 0 ? (
            paginatedMember.map((member) => (
                <Col key={member.ID} xl={12}>
                    <Card className="card-room">
                        <Row justify="center" align="middle" >
                          <Col xl={6}>
                          <img src={member.Profile} className="profile" />
                          </Col>
                          <Col xl={18}>
                            <Row gutter={[10,10]} justify="center" align="middle">
                              <Col xl={3}>
                                {<UserOutlined style={{ fontSize: '40px' , marginLeft: '6px'}} />}
                              </Col>
                              <Col xl={18}>
                                  <Card className="card-room-title" bodyStyle={{ padding: 8 }}>
                                      {"คุณ "}{member.FirstName}{" "}{member.LastName}
                                  </Card>
                              </Col>
                              <Col xl={3}>
                                <Dropdown
                                    menu={{
                                        items: [
                                            {
                                              label: "แก้ไขข้อมูล",
                                              key: "1",
                                              icon: <EditOutlined />,
                                              onClick: () => navigate(`/member/edit/${member.ID}`),
                                            },
                                            {
                                              label: "รีเซ็ตรหัสผ่าน",
                                              key: "2",
                                              icon: <KeyOutlined />,
                                              onClick: () => showModalResetPassword(member.ID?.toString() || ""),
                                            },
                                            {
                                              label: "ลบข้อมูล",
                                              key: "3",
                                              icon: <DeleteOutlined />,
                                              onClick: () => showDeleteConfirmModal(member.ID?.toString() || ""),
                                              danger: true,
                                            },
                                        ],
                                    }}
                                >
                                    <Button type="primary" icon={<SettingOutlined />} size={"large"} className="config-btn" />
                                </Dropdown>
                              </Col>
                              <Col xl={3}>
                                {<MailOutlined style={{ fontSize: '40px' , marginLeft: '6px'}} />}
                              </Col>
                              <Col xl={21}>
                                  <Card className="card-room-title" bodyStyle={{ padding: 8 }}>
                                    {member.Email}
                                  </Card>
                              </Col>
                              <Col xl={3}>
                                {<IdcardOutlined style={{ fontSize: '40px' , marginLeft: '6px'}} />}
                              </Col>
                              <Col xl={10}>
                                  <Card className="card-room-title" bodyStyle={{ padding: 8 }}>
                                    {formatNationalID(member.NationalId || "") || "ไม่มีข้อมูล"}
                                  </Card>
                              </Col>
                              <Col xl={3}>
                                {<PhoneOutlined style={{ fontSize: '40px' , marginLeft: '4px'}} />}
                              </Col>
                              <Col xl={8}>
                                  <Card className="card-room-title" bodyStyle={{ padding: 8 }}>
                                    {formatPhoneNumber(member.PhoneNumber || "") || "ไม่มีข้อมูล"}
                                  </Card>
                              </Col>
                              <Col xl={3}>
                                {<UserAddOutlined style={{ fontSize: '40px' , marginLeft: '6px'}} />}
                              </Col>
                              <Col xl={10}>
                                  <Card className="card-room-title" bodyStyle={{ padding: 8 }}>
                                    {member.Employee?.FirstName }{" "}{member.Employee?.LastName}
                                  </Card>
                              </Col>
                              <Col xl={3}>
                                {getIconGender(member.GenderID || 0)}
                              </Col>
                              <Col xl={8}>
                                  <Card className="card-room-title" bodyStyle={{ padding: 8 }}>
                                    {member.Gender?.Name || "ไม่มีข้อมูล"}
                                  </Card>
                              </Col>
                            </Row>
                          </Col>
                        </Row>
                    </Card>
                </Col>
            ))
        ) : (
            <Col span={24}>
                <div 
                    style={{ 
                        display: "flex", 
                        flexDirection: "column", 
                        justifyContent: "flex-end", 
                        alignItems: "center", 
                        minHeight: "40vh", // กำหนดความสูงขั้นต่ำ 
                        padding: "20px", 
                        color: "#999" 
                    }}
                >
                    <InboxOutlined  style={{ fontSize: "48px", marginBottom: "16px" }} />
                    <p style={{ fontSize: "16px", color: "#999" }}>ไม่มีพื้นที่ส่วนกลางว่างให้บริการ</p>
                </div>
            </Col>
            )}
        </Row>
      </div>
    
        <Col xl={24} style={{display: "flex", justifyContent: "flex-end", }}>
            <Pagination
                current={currentPage}
                pageSize={pageSize}
                total={members.length}
                onChange={(page) => setCurrentPage(page)}
                style={{ marginTop: 16 }}
            />
        </Col>
      </Card>

      <Modal
        title="ยืนยันการลบ"
        visible={isModalVisible}
        onOk={handleDeleteMember}
        onCancel={() => setIsModalVisible(false)}
        okType="danger"
        okText="ลบ"
        cancelText="ยกเลิก"
      >
        <p>คุณแน่ใจเหรอว่าต้องการลบข้อมูลสมาชิกคนนี้ ?</p>
      </Modal>

      <Modal
        title="รีเซ็ตรหัสผ่าน"
        open={isModalOpenResetPassword}
        onCancel={handleCancelResetPassword}
        footer={null}
      >
        <Form form={formReset} layout="vertical" onFinish={onFinishResetPassword} autoComplete="off">
          <Row gutter={[16, 0]}>
            <Col xs={24} sm={24} md={12}>
              <Form.Item
                label="รหัสผ่านใหม่"
                name="NewPassword"
                rules={[
                  { required: true, message: "กรุณากรอกรหัสผ่านใหม่ !" },
                  { min: 6, message: "รหัสผ่านใหม่ต้องมีอย่างน้อย 6 ตัวอักษร" },
                ]}
              >
                <Input.Password onChange={handleNewPasswordChange}/>
              </Form.Item>
            </Col>

            <Col xs={24} sm={24} md={12}>
              <Form.Item
                label="ยืนยันรหัสผ่านใหม่"
                name="ConfirmPassword"
                rules={[{ required: true, message: "กรุณายืนยันรหัสผ่านใหม่ !" },{ min: 6, message: "รหัสผ่านใหม่ต้องมีอย่างน้อย 6 ตัวอักษร" },]}
              >
                <Input.Password onChange={handleConfirmPasswordChange}/>
              </Form.Item>
            </Col>

          </Row>

          <Row justify="center">
            <Col style={{ marginTop: "40px" }}>
              <Form.Item>
                <Space>
                  <Button 
                    type="primary" 
                    htmlType="submit" 
                    style={{ backgroundColor: "#FF7D29"}}
                    loading={isSubmitting}
                    disabled={isSubmitting}
                    >
                    บันทึก
                  </Button>
                </Space>
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </Modal>
    </>
  );
}

