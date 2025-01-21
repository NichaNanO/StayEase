import React, { useState, useEffect } from "react";
import {
  Table,
  Modal,
  Button,
  Form,
  Input,
  DatePicker,
  Card,
  Space,
  message,
  Spin,
  InputNumber,
  Row , Col
} from "antd";
import { GetFees, CreateFee, UpdateFee, DeleteFee , } from "../../../services/https";

import { Fee as FeeInterface, FeeNoID } from "../../../interfaces/IFee";
import moment from "moment";

const Fee: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingData, setEditingData] = useState<FeeInterface | null>(null);
  const [feeRates, setFeeRates] = useState<FeeInterface[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [form] = Form.useForm();

  const fetchFees = async () => {
    setLoading(true);
    try {
      const fees: { data: FeeInterface[] } = await GetFees();
      if (fees && Array.isArray(fees.data)) {
        setFeeRates(fees.data);
      } else {
        message.error("ข้อมูลไม่ถูกต้อง");
      }
    } catch (error) {
      console.error(error);
      message.error("ไม่สามารถดึงข้อมูลค่าบริการ");
      setFeeRates([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFees();
  }, []);

  const openModal = (data: FeeInterface | null = null) => {
    setEditingData(data);
    if (data) {
      form.setFieldsValue({
        FeeType: data.FeeType,
        FeeRate: data.FeeRate,
        EffectiveDate: moment(data.EffectiveDate),
      });
    } else {
      form.resetFields();
    }
    setIsModalOpen(true);
  };

  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      const feeData = {
        FeeType: values.FeeType,
        FeeRate: values.FeeRate,
        EffectiveDate: values.EffectiveDate.toISOString(),
      };

      if (editingData) {
        await UpdateFee(editingData.ID, feeData as FeeInterface);
        setFeeRates((prev) =>
          prev.map((fee) =>
            fee.ID === editingData.ID ? { ...fee, ...feeData } : fee
          )
        );
        message.success("แก้ไขข้อมูลอัตราค่าบริการสำเร็จ");
      } else {
        const response = await CreateFee(feeData as FeeNoID);
        console.log(response);
        fetchFees();
        message.success("เพิ่มประเภทค่าบริการใหม่สำเร็จ");
      }

      setIsModalOpen(false);
    } catch (error) {
      console.error("Error during create/update:", error);
      message.error("ไม่สามารถบันทึกข้อมูลได้");
    }
  };

  const handleDelete = async (id: number) => {
    Modal.confirm({
      title: "คุณต้องการลบประเภทค่าบริการนี้ใช่หรือไม่?",
      okText: "ใช่",
      cancelText: "ไม่ใช่",
      onOk: async () => {
        try {
          await DeleteFee(id);
          setFeeRates((prev) => prev.filter((item) => item.ID !== id));
          message.success("ลบอัตราค่าบริการเรียบร้อย");
        } catch (error) {
          console.error(error);
          message.error("ไม่สามารถลบอัตราค่าบริการได้");
        }
      },
    });
  };

  return (
     <Card
           style={{
             borderRadius: "10px",
             width: "100%",
             height: "100%",
             boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)",
             padding: "20px",
           }}
         >
           <Card
            style={{
              border: "3px solid #8f969a",
              boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
              borderRadius: "12px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              fontSize: "18px",
              margin: "20px",
              width: "100%",
              height: "20%",
            }}
          >
             <h2 style={{ margin: 0, fontWeight: "bold" }}>จัดการอัตราค่าบริการ</h2>
           </Card>
        <Space direction="vertical" style={{ width: "100%" }}>
          <div style={{ textAlign: "center"}}>
          <Button
            type="primary"
            onClick={() => openModal(null)}
            style={{
              backgroundColor: ' #0aa53e',
              borderColor: ' #0aa53e',
              fontWeight: "bold",
              marginBottom: "20px",
              width: "20%",
            }}
          >
            เพิ่มประเภทค่าบริการใหม่
          </Button>
          </div>

          {loading ? (
            <Spin tip="กำลังโหลดข้อมูล..." />
          ) : (
            <Table
              dataSource={feeRates}
              columns={[
                { title: "ประเภทค่าบริการ", dataIndex: "FeeType", key: "FeeType" },
                { title: "อัตราค่าบริการ (บาท)", dataIndex: "FeeRate", key: "FeeRate" },
                {
                  title: "วันที่เริ่มมีผล",
                  dataIndex: "EffectiveDate",
                  key: "EffectiveDate",
                  render: (date) => moment(date).format("YYYY-MM-DD"),
                },
                {
                  title: "การกระทำ",
                  key: "action",
                  render: (_, record) => (
                    <Space>
                      <Button
                        onClick={() => openModal(record)}
                        type="link"
                        style={{ color: ' #0aa53e'}}
                      >
                        แก้ไข
                      </Button>
                      <Button
                        onClick={() => handleDelete(record.ID)}
                        type="link"
                        danger
                      >
                        ลบ
                      </Button>
                    </Space>
                  ),
                },
              ]}
              rowKey={(record) => record.ID.toString()}
              bordered
              style={{ backgroundColor: "#ffffff" }}
            />
          )}
        </Space>

      <Modal
        title={
          <h3 style={{ textAlign: "center", color: 'rgb(218, 165, 32)' }}>
            {editingData
              ? "แก้ไขข้อมูลอัตราค่าบริการ"
              : "เพิ่มประเภทค่าบริการใหม่"}
          </h3>
        }
        visible={isModalOpen}
        onOk={handleOk}
        onCancel={() => setIsModalOpen(false)}
        style={{
          borderRadius: "10px",
        }}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="FeeType"
            label="ประเภทค่าบริการ"
            rules={[{ required: true, message: "กรุณากรอกประเภทค่าบริการ" }]}
          >
            <Input placeholder="ประเภทค่าบริการ" />
          </Form.Item>

          <Form.Item
            name="FeeRate"
            label="อัตราค่าบริการ"
            rules={[
              { required: true, message: "กรุณากรอกอัตราค่าบริการ" },
              {
                type: "number",
                min: 1,
                message: "อัตราค่าบริการต้องเป็นตัวเลขมากกว่า 0",
              },
            ]}
          >
            <InputNumber
              placeholder="กรอกอัตราค่าบริการ"
              style={{ width: "100%" }}
              min={1}
            />
          </Form.Item>

          <Form.Item
            name="EffectiveDate"
            label="วันที่เริ่มมีผล"
            rules={[{ required: true, message: "กรุณาเลือกวันที่เริ่มมีผล" }]}
          >
            <DatePicker style={{ width: "100%" }} />
          </Form.Item>
        </Form>
      </Modal>
      </Card>
  );
};

export default Fee;
