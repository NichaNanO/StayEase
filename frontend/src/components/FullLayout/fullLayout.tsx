import React from "react";
import { Routes, Route } from "react-router-dom";
import "../../App.css";
import { Breadcrumb, Layout, theme, message } from "antd";

import Bar from "../Header/index"
import BarMember from "../Header/member.tsx"
import BarEmployee from "../Header/employee.tsx"

import Dashboard from "../Pages/dashboard/dashboard";

import Room from "../Pages/Room/index.tsx"
import FacilityManager from "../Pages/Facility/Manager/index.tsx";
import FacilityBooking from "../Pages/Facility/Member/index.tsx";

import Employee from "../Pages/Employee/employee";
import EmployeeCreate from "../Pages/Employee/create/createEmployee";
import EmployeeEdit from "../Pages/Employee/edit/editEmployee";
import ProfileEdit from "../Pages/ProfileEdit/profileEdit";
import ChangePassword from "../Pages/ProfileEdit/changePassword";

import Member from "../Pages/Member/member"
import MemberCreate from "../Pages/Member/create/createMember"
import MemberEdit from "../Pages/Member/edit/editMember"

//ระบบแจ้งรับพัสดุ
import Parcel from "../Pages/Parcel/parcel"
import ParcelCreate from "../Pages/Parcel/create/createParcel"
import ParcelEdit from "../Pages/Parcel/edit/editParcel";
import GetParcel from "../Pages/Parcel/getParcel/listGetParcel";
import ParcelPickup from "../Pages/Parcel/getParcel/pickupParcel";

//ระบบบริการหอพัก

import Work from "../Pages/Work/create/listwork.tsx";
import WorkCreate from "../Pages/Work/create/createWork.tsx";
import ListAssignWork from "../Pages/Work/assign/listWork.tsx";
import AssignWork from "../Pages/Work/assign/assignWork.tsx";
import ListReportWork from "../Pages/Work/finish/listReportWork.tsx";
import CompleteWork from "../Pages/Work/finish/completeWork.tsx";

import ContractPage from "../Pages/contract/index";
import CreateContract from "../Pages/contract/create/index.tsx";
import EditContract from "../Pages/contract/edit/index.tsx";

import PaymentPage from "../Pages/payment/PaymentPage/index.tsx";
import AdminCheckSlipPage from "../Pages/payment/employee/index.tsx";
//ระบบคำนวณค่าใช้จ่ายหอพัก
import Fee from "../Pages/Fee/index";
import Usage from "../Pages/Usage/index";
import Additional from "../Pages/Additional/index";

//ระบบทำบิล
import BillManagement from "../Pages/BillManagement/index";
import MyBills from "../Pages/MyBills/index";

//ระบบเบิกของ
import Request from "../Pages/Request/Request.tsx";
import SideLayout from "../Pages/Request/SideLayout/SideLayout.tsx";
import RequestCreate from "../Pages/Request/Createrequest.tsx";
import ApprovalEmployee from "../Pages/Request/ApprovedRequest.tsx";
import UpdateRequest from "../Pages/Request/UpdateRequest.tsx";
import Approval from "../Pages/Request/Approval.tsx";
import ApprovalCreate from "../Pages/Request/CreateApproval.tsx";

//ระบบแจ้งข่าวสาร
import NewsManagement from "../Pages/Announcement/NewsManagement.tsx";
import EditNews from "../Pages/Announcement/EditNews.tsx";
import NewsDetail from "../Pages/Announcement/NewsDetail.tsx";
import NewsList from "../Pages/Announcement/NewsList.tsx";
import NewsCreate from "../Pages/Announcement/CreateNews.tsx";

const { Content } = Layout;

const FullLayout: React.FC = () => {
    const [_messageApi, contextHolder] = message.useMessage();
    //ใช้ underscore ( _ ) แก้ปัญหา Declared but not use
    
    const positionID = localStorage.getItem("positionID");
    let role = "";
    if (positionID === "1" || positionID === "2") {
      role = "Manager";
    } else if (positionID === "6") {
      role = "Member";
    } else {
      role = "Employee";
    }
  
    const renderSider = () => {
      if (role === "Manager") {
        return <Bar />;
      } else if (role === "Member") {
        return <BarMember />;
      } else {
        return <BarEmployee />;
      }
    };
  
    const {
      token: { colorBgContainer: _colorBgContainer },
    } = theme.useToken();
  
    return (
      <>
        {contextHolder}
        <Layout style={{ minHeight: "100vh", backgroundColor: "#F5F5F5" }}>
          {renderSider()}
  
          <Layout style={{ backgroundColor: "#595959", minHeight: "100vh" }}>
            <Content style={{ margin: "0 30px" }}>
              <Breadcrumb style={{ margin: "16px 0" }} />
              <div
                style={{
                  padding: 24,
                  minHeight: "93%",
                  maxHeight: "93%",
                  background: "#f5f5f5",
                  borderRadius: "8px",
                  boxShadow: "0 4px 12px rgba(0, 0, 0, 0.1)", 
                }}
              >
                <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/employee" element={<Employee />} />
                    <Route path="/employee/create" element={<EmployeeCreate />} />
                    <Route path="/employee/edit/:id" element={<EmployeeEdit />} />
                    <Route path="/profileEdit" element={<ProfileEdit />} />
                    <Route path="/changePassword" element={<ChangePassword />} />
                    <Route path="/member" element={<Member />} />
                    <Route path="/member/create" element={<MemberCreate />} />
                    <Route path="/member/edit/:id" element={<MemberEdit />} />
                    <Route path="/room" element={<Room />}></Route>
                    <Route path="/facilityarea" element={<FacilityManager />}></Route>
                    <Route path="/booking" element={<FacilityBooking />}></Route>

                    <Route path="/parcel" element={<Parcel />} />
                    <Route path="/parcel/create" element={<ParcelCreate />} />
                    <Route path="/parcel/edit/:id" element={<ParcelEdit />} />
                    <Route path="/parcels" element={<GetParcel />} />
                    <Route path="/parcels/edit/:id" element={<ParcelPickup />} />

                    <Route path="/work" element={<Work />} />
                    <Route path="/work/create" element={<WorkCreate />} />
                    <Route path="/assignWork" element={<ListAssignWork />} />
                    <Route path="/assignWork/edit/:id" element={<AssignWork />} />
                    <Route path="/completeWork" element={<ListReportWork />} />
                    <Route path="/completeWork/edit/:id" element={<CompleteWork />} />

                    <Route path="/contracts" element={<ContractPage />} />
                    <Route path="/contract/create" element={<CreateContract />} />
                    <Route path="/contract/edit/:id" element={<EditContract />} />

                    <Route path="/fee" element={<Fee />} />
                    <Route path="/usage" element={<Usage />} />
                    <Route path="/additional" element={<Additional />} />
                    <Route path="/billmanagement" element={<BillManagement />} />
                    <Route path="/mybills" element={<MyBills />} />

                    <Route path="/payment/create/:id" element={<PaymentPage />} />
                    <Route path="/payments" element={<AdminCheckSlipPage />} />
                    {/* ระบบเบิกของ */}
                    <Route
                      element={
                      <SideLayout />
                    }
                    >
                      <Route path="/request" element={<Request />} />
                      <Route path="/request/create" element={<RequestCreate />} />
                      <Route path="/request/edit/:id" element={<UpdateRequest />} />
                      <Route path="/request/approved" element={<ApprovalEmployee />} />
                    </Route>

                    <Route path="/approval" element={<Approval />} />
                    <Route path="/approval/create/:id" element={<ApprovalCreate />} />

                    {/* ระบบเบิกของ */}

                    {/* ระบบแจ้งข่าวสาร */}
                    <Route path="/news" element={<NewsManagement />} />
                    <Route path="/news/create" element={<NewsCreate />} />
                    <Route path="/news/list" element={<NewsList />} />
                    <Route path="/news/detail/:id" element={<NewsDetail />} />
                    <Route path="/news/edit/:id" element={<EditNews />} />
                    {/* ระบบแจ้งข่าวสาร */}

                </Routes>
              </div>
            </Content>
          </Layout>
        </Layout>
      </>
    );
  };
  
  export default FullLayout;
  