import { createBrowserRouter} from "react-router";
import Rootlayout from "../Layout/Rootlayout";
import Home from "../pages/Home/Home/Home";
import AuthLayout from "../Layout/AuthLayout";
import Login from "../pages/Authencation/Login";
import Register from "../pages/Authencation/Register";
import Coverage from "../pages/Coverage/Coverage";
import Privetroutes from "./Privetroutes";
import Sendpersel from "../pages/Sendpersel/Sendpersel";
import DasebordLayout from "../Layout/DasebordLayout";
import Myparcels from "../pages/Dashbord/Myparcels/Myparcels";
import Payment from "../pages/Dashbord/payment/Payment";
import paymentHistory from "../pages/Dashbord/payment/paymentHistory";
import Trackparcels from "../pages/Dashbord/Trackparcels/Trackparcels";
import BeARider from "../pages/BeARider/BeARider";
import PendingRiders from "../pages/Dashbord/PendingRiders/PendingRiders";
import ActiveRiders from "../pages/Dashbord/ActiveRiders/ActiveRiders";
import MakeAdmin from "../pages/Dashbord/MakeAdmin/MakeAdmin";
import Forbidden from "../pages/Forbated/Forbated";
import AdminRouter from "./AdminRouter";
import AssindRider from "../pages/Dashbord/AssindRider/AssindRider";
import PendingDeliveries from "../pages/Dashbord/PendingDeliveries/PendingDeliveries";
import RiderRoutes from "./RiderRoutes";
import ComplitedDelivery from "../pages/Dashbord/ComplitedDelivery/ComplitedDelivery";
import MyEarnings from "../pages/Dashbord/MyEarnings/MyEarnings";
import DeshboardHome from "../pages/Dashbord/Deshboardhome/DeshboardHome";
 export const router = createBrowserRouter([
  {
    path: "/",
   Component:Rootlayout,
   children:[
    {
        index: true,
        Component: Home
    },
    {
   path:'/Coverage',
   Component:Coverage,
   loader:()=> fetch('./servicecenter.json')
    },
    {
      path:'/Forbidden ',
      Component:Forbidden
    },
    {
      path:'/Sendpersel',
      element:<Privetroutes>
        <Sendpersel></Sendpersel>
      </Privetroutes>,
      loader:()=> fetch('./servicecenter.json')
    },
    {
      path:'/BeARider',
      element:<Privetroutes>
        <BeARider></BeARider>
      </Privetroutes>,
       loader:()=> fetch('./servicecenter.json')
    }
   ]
  },
  {
    path: '/',
    Component: AuthLayout ,
    children:[
       {
        path:'/Login',
        Component: Login
       },
       {
        path:'/Register',
        Component: Register
       }
    ]
  },
  {
   path:'/dashbord',
   element:<Privetroutes>
    <DasebordLayout></DasebordLayout>
   </Privetroutes>,
    children:[
      {
        index:true,
        Component:DeshboardHome
      },
     {
      path:'Myparcels',
      Component :Myparcels
     },
     {
      path:'Payment/:id',
      Component: Payment
     },
     {
      path:'paymentHistory',
      Component:paymentHistory
     },
     {
       path:'Trackparcels',
       Component:Trackparcels
     },
     //Rider only Routes
     {
      path:'PendingDeliveries',
      element:<RiderRoutes>
        <PendingDeliveries></PendingDeliveries>
      </RiderRoutes>
     },
     {
    path :'ComplitedDelivery',
    element: <RiderRoutes>
      <ComplitedDelivery></ComplitedDelivery>
    </RiderRoutes>
     },
     {
      path:'MyEarnings',
      element:<RiderRoutes>
        <MyEarnings></MyEarnings>
      </RiderRoutes>
     },
     //Admin only Routes 
     {
      path:'AssindRider',
      element:<AdminRouter>
        <AssindRider></AssindRider>
      </AdminRouter>
     },
     {
      path:'PendingRiders',
      element:<AdminRouter>
        <PendingRiders></PendingRiders>
      </AdminRouter>
  
     },
     {
      path:'ActiveRiders ',
      element:<AdminRouter>
       <ActiveRiders></ActiveRiders>
      </AdminRouter>
     
     },
     {
    path:"MakeAdmin",
    element:<AdminRouter>
      <MakeAdmin></MakeAdmin>
    </AdminRouter>
    
     }

    ]
  }
]);