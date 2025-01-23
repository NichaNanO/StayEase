import React from "react";
import { Layout, Menu } from "antd";
import { Link, Outlet } from "react-router-dom";
import { CheckOutlined, CloseOutlined, PlusOutlined, UnorderedListOutlined } from "@ant-design/icons";
import './SideLayout.css';

const { Content, Sider } = Layout;
const { SubMenu } = Menu;

function SideLayout() {
  return (
    <Layout className="sider-layout">
      <Sider className="sider" collapsible>
        <div className="logo">
          จักการคำขอ
        </div>
        <Menu theme="light" mode="inline">
          <SubMenu key="manage" icon={<UnorderedListOutlined />} title="รายการคำขอ">
              <Menu.Item key="1-1" icon={<CloseOutlined />}>
                <Link to="/request">ยังไม่อนุมัติ</Link>
              </Menu.Item>
              <Menu.Item key="1-2" icon={<CheckOutlined />} >
                <Link to="/request/approved">อนุมัติแล้ว</Link>
              </Menu.Item>
          </SubMenu>
          <Menu.Item key="4" icon={<PlusOutlined />}>
          <Link to="/request/create">เพิ่มคำขอ</Link>
          </Menu.Item>
        </Menu>
      </Sider>
      <Layout>
        <Content className="content">
          <div className="content-container">
            <Outlet />
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}

export default SideLayout;
