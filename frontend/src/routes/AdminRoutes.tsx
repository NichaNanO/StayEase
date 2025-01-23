import { lazy } from "react";
import { RouteObject } from "react-router-dom";
import Loadable from "../components/third-party/Loadable";

import FullLayout from "../components/FullLayout/fullLayout";
import AdminCheckSlipPage from "../components/Pages/payment/employee";
import PaymentPage from "../components/Pages/payment/PaymentPage";

const LoginPages = Loadable(lazy(() => import("../components/Pages/login/login")));
const Dashboard = Loadable(lazy(() => import("../components/Pages/dashboard/dashboard")))

const Room = Loadable(lazy(() => import("../components/Pages/Room/index")))
const FacilityManager = Loadable(lazy(() => import("../components/Pages/Facility/Manager/index")))
const FacilityBooking = Loadable(lazy(() => import("../components/Pages/Facility/Member/index")))

const ProfileEdit = Loadable(lazy(() => import("../components/Pages/ProfileEdit/profileEdit")))
const ChangePassword = Loadable(lazy(() => import("../components/Pages/ProfileEdit/changePassword")))

const Employee = Loadable(lazy(() => import("../components/Pages/Employee/employee")))
const CreateEmployee = Loadable(lazy(() => import("../components/Pages/Employee/create/createEmployee")))
const EditEmployee = Loadable(lazy(() => import("../components/Pages/Employee/edit/editEmployee")))

const Member = Loadable(lazy(() => import("../components/Pages/Member/member")))
const CreateMember = Loadable(lazy(() => import("../components/Pages/Member/create/createMember")))
const EditMember = Loadable(lazy(() => import("../components/Pages/Member/edit/editMember")))

// const FacilityManager = Loadable(lazy(() => import("../components/Pages/Facility/Manager/index")))

// const ProfileEdit = Loadable(lazy(() => import("")))

//ระบบแจ้งรับพัสดุ
const Parcel = Loadable(lazy(() => import("../components/Pages/Parcel/parcel")))
const CreateParcel =Loadable(lazy(() => import("../components/Pages/Parcel/create/createParcel")))
const EditParcel = Loadable(lazy(() => import("../components/Pages/Parcel/edit/editParcel")))

const GetYouParcel = Loadable(lazy(() => import("../components/Pages/Parcel/getParcel/listGetParcel")))
const PickupParcel = Loadable(lazy(() => import("../components/Pages/Parcel/getParcel/pickupParcel")))
// ระบบบริการหอพัก
const GetWork = Loadable(lazy(() => import("../components/Pages/Work/create/listwork")))
const CreateTheWork = Loadable(lazy(() => import("../components/Pages/Work/create/createWork")))

const ListWork = Loadable(lazy(() => import("../components/Pages/Work/assign/listWork")))
const AssignWork = Loadable(lazy(() => import("../components/Pages/Work/assign/assignWork")))

const ListReportWork = Loadable(lazy(() => import("../components/Pages/Work/finish/listReportWork")))
const CompleteWork = Loadable(lazy(() => import("../components/Pages/Work/finish/completeWork")))

const ContractPage = Loadable(lazy(() => import("../components/Pages/contract/index")));
const CreateContract = Loadable(lazy(() => import("../components/Pages/contract/create/index")));
const EditContract = Loadable(lazy(() => import("../components/Pages/contract/edit/index")));

//ระบบคำนวณค่าใช้จ่ายหอพัก
const Fee = Loadable(lazy(() => import("../components/Pages/Fee/index")));
const Usage = Loadable(lazy(() => import("../components/Pages/Usage/index")));
const Additional = Loadable(lazy(() => import("../components/Pages/Additional/index")));

//ระบบทำบิล
const BillManagement = Loadable(lazy(() => import("../components/Pages/BillManagement/index")));
const MyBills = Loadable(lazy(() => import("../components/Pages/MyBills/index")));

//ระบบเบิกของ
const Request = Loadable(lazy(() => import("../components/Pages/Request/Request")));
const RequestCreate = Loadable(lazy(() => import("../components/Pages/Request/Createrequest")));
const ApprovalEmployee = Loadable(lazy(() => import("../components/Pages/Request/ApprovedRequest")));
const UpdateRequest = Loadable(lazy(() => import("../components/Pages/Request/UpdateRequest")));
const ApprovalCreate = Loadable(lazy(() => import("../components/Pages/Request/CreateApproval")));
const Approval = Loadable(lazy(() => import("../components/Pages/Request/Approval")));

//ระบบแจ้งข่าวสาร
const NewsManagement = Loadable(lazy(() => import("../components/Pages/Announcement/NewsManagement")));
const NewsCreate = Loadable(lazy(() => import("../components/Pages/Announcement/CreateNews")));
const NewsList = Loadable(lazy(() => import("../components/Pages/Announcement/EditNews")));
const NewsDetail = Loadable(lazy(() => import("../components/Pages/Announcement/NewsList")));
const EditNews = Loadable(lazy(() => import("../components/Pages/Announcement/NewsManagement")));

const AdminRoutes = (isLoggedIn: boolean, role: string): RouteObject => {

    const employeeRoutes = [
        {
          path: "/employee",
          element: <Employee />,
        },
        {
          path: "/employee/create",
          element: <CreateEmployee />,
        },
        {
          path: "/employee/edit/:id",
          element: <EditEmployee />,
        },
    ];

    const memberRoutes = [
      {
        path: "/member",
        element: <Member />,
      },
      {
        path: "/member/create",
        element: <CreateMember />,
      },
      {
        path: "/member/edit/:id",
        element: <EditMember />,
      },
    ];

    //ระบบแจ้งรับพัสดุ
    
    const ParcelRoutes = [
      {
        path: "/parcel",
        element: <Parcel />,
      },
      {
        path: "/parcel/create",
        element: <CreateParcel />,
      },
      {
        path: "/parcel/edit/:id",
        element: <EditParcel />,
      },
    ];

    const GetParcelRoutes = [
      {
        path: "/parcels",
        element: <GetYouParcel />,
      },
      {
        path: "/parcels/edit/:id",
        element: <PickupParcel />,
      },
    ];

     //ระบบบริการหอพัก
    const WorkRoutes = [
      {
        path: "/work",
        element: <GetWork />,
      },
      {
        path: "/work/create",
        element: <CreateTheWork />,
      },
    ];
    const AssignWorkRoutes = [
      {
        path: "/assignWork",
        element: <ListWork />,
      },
      {
        path: "/assignWork/edit/:id",
        element: <AssignWork />,
      },

    ];
    const CompleteWorkRoutes = [
      {
        path: "/completeWork",
        element: <ListReportWork />,
      },
      {
        path: "/completeWork/edit/:id",
        element: <CompleteWork />,
      },

    ];

    const contractRoutes: RouteObject[] = [
      {
        path: "/contracts",
        element: <ContractPage />,
      },
      {
        path: "/contract/create",
        element: <CreateContract />,
      },
      {
        path: "/contract/edit/:id",  // เพิ่มเส้นทางแก้ไขข้อมูลสัญญา
        element: <EditContract />,
      },
    ];
    const paymentRoutes: RouteObject[] = [
      {
        path: "/payments",
        element: <AdminCheckSlipPage />,
      },
      
    ];

    //ระบบคำนวณค่าใช้จ่ายหอพัก
    // const CalculatorRoutes = [
    //   {
    //     path: "/usage",
    //     element: <Usage />,
    //   },
    //   {
    //     path: "/fee",
    //     element: <Fee />,
    //   },
    //   {
    //     path: "/additional",
    //     element: <Additional />,
    //   },
    // ];

    //ระบบเบิกของ
    const RequestRoutes = [
      {
        path: "/request",
        element: <Request />,
      },
      {
        path: "/request/create",
        element: <RequestCreate />,
      },
      {
        path: "/request/edit/:id",
        element: <UpdateRequest />,
      },
      {
        path: "/request/approved",
        element: <ApprovalEmployee />,
      },
    ];
    const ApproveRoutes = [
      {
        path: "/approval",
        element: <Approval />,
      },
      {
        path: "/approval/create/:id",
        element: <ApprovalCreate />
      },
      ];

      //ระบบแจ้งข่าวสาร
      const NewsRoutes = [
        {
          path: "/news",
          element: <NewsManagement />,
        },
        {
          path: "/news/create",
          element: <NewsCreate />,
        },
        {
          path: "/news/list",
          element: <NewsList />,
        },
        {
          path: "/news/detail/:id",
          element: <NewsDetail />,
        },
        {
          path: "/news/edit/:id",
          element: <EditNews />,
        },
      ];

    return {
        path: "/",
        element: isLoggedIn ? <FullLayout /> : <LoginPages />,
        children: [
        {
          path: "/dashboard",
          element: <Dashboard />,
        },
        {
            path: "/profileEdit",
            element: <ProfileEdit />,
        },
        {
            path: "/changePassword",
            element: <ChangePassword />,
        },
        {
          path: "/booking",
          element: <FacilityBooking />,
        },
        {
          path: "/parcels",
          children: GetParcelRoutes,
        }, 
        {
          path: "/work",
          children: WorkRoutes,
        }, 
        {
          path: "/mybills",
          element: <MyBills/>,
        }, 
        {
          path: "/payment/create/:id",
          element: <PaymentPage />,
        }, 

        //ระบบแจ้งข่าวสาร
        {
          path: "/news/list",
          element: <NewsList />,
        },
        {
          path: "/news/detail/:id",
          element: <NewsDetail />,
        },
        ...(role === "Employee" || role === "Manager" ? [
          // {
          //   path: "/room",
          //   element: <Room />,
          // },
          {
            path: "/parcel",
            children: ParcelRoutes,
          },
          {
            path: "/completeWork",
            children: CompleteWorkRoutes,
          },

          //ระบบเบิกของ
          {
            path: "/request",
            children: RequestRoutes,
          },

          //ระบบแจ้งข่าวสาร
        {
          path: "/news/list",
          element: <NewsList />,
        },
        {
          path: "/news/detail/:id",
          element: <NewsDetail />,
        },
        ] : []),

        ...(role === "Manager" ? [
          {
            path: "/employee",
            children: employeeRoutes,
          },
          {
            path: "/member",
            children: memberRoutes,
          },
          {
            path: "/room",
            element: <Room/>,
          },
          {
            path: "/facilityarea",
            element: <FacilityManager/>,
          },
          {
            path: "/assignWork",
            children: AssignWorkRoutes,
          },
          {
            path: "/completeWork",
            children: CompleteWorkRoutes,
          }
          ,
          {
            path: "/fee",
            element: <Fee/>,
          },
          {
            path: "/usage",
            element: <Usage/>,
          },
          {
            path: "/additional",
            element: <Additional/>,
          },
          {
            path: "/billmanagement",
            element: <BillManagement/>,
          },...contractRoutes,

          //ระบบเบิกของ
          {
            path: "/approval",
            children: ApproveRoutes,
          },

          //ระบบแจ้งข่าวสาร
          {
            path: "/news",
            children: NewsRoutes,
          }
        ] : []),

        ]
    }
}

export default AdminRoutes;