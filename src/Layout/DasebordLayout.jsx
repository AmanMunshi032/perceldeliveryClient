import React from "react";
import { NavLink, Outlet } from "react-router";
import ProFastlogo from "../pages/Shared/PorFastLogo/ProFastlogo";
import {
  FaHome,
  FaBoxOpen,
  FaCreditCard,
  FaSearchLocation,
  FaUserEdit,
  FaUserCheck,
  FaUserClock,
  FaCar,
  FaMotorcycle,
  FaTasks,
  FaCheckCircle,
  FaMoneyBillWave,
} from "react-icons/fa";
import { IoBicycle } from "react-icons/io5";
import { RiAdminFill } from "react-icons/ri";
import useUserRole from "../Hooks/UseUserRole";
const DasebordLayout = () => {
  const { role, roleLoading } = useUserRole();
  // console.log(role, roleLoading)
  return (
    //        <div className="drawer lg:drawer-open">
    //   <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
    //   <div className="drawer-content flex flex-col items-center justify-center">
    //     {/* Page content here */}
    //     <label htmlFor="my-drawer-2" className="btn btn-primary drawer-button lg:hidden">
    //       Dashbord
    //     </label>
    //   {/* parcel content here  */}
    //     <Outlet></Outlet>
    //     {/* page content here
    //      */}
    //   </div>

    //   <div className="drawer-side">
    //     <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
    //     <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
    //       {/* Sidebar content here */}
    //       <li><a>Sidebar Item 1</a></li>
    //       <li><a>Sidebar Item 2</a></li>
    //     </ul>
    //   </div>
    // </div>
    <div className="drawer lg:drawer-open">
      <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
      <div className="drawer-content flex flex-col">
        {/* Navbar */}
        <div className="navbar bg-base-300 w-full lg:hidden">
          <div className="flex-none ">
            <label
              htmlFor="my-drawer-2"
              aria-label="open sidebar"
              className="btn btn-square btn-ghost"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                className="inline-block h-6 w-6 stroke-current"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </label>
          </div>
          <div className="mx-2 flex-1 px-2 lg:hidden">Dashboard</div>
        </div>
        {/* Page content here */}
        <Outlet></Outlet>
        {/* Page content here */}
      </div>
      <div className="drawer-side">
        <label
          htmlFor="my-drawer-2"
          aria-label="close sidebar"
          className="drawer-overlay"
        ></label>
        <ul className="menu bg-base-200 text-base-content min-h-full w-80 p-4">
          {/* Sidebar content here */}
          <NavLink to="/">
            <ProFastlogo></ProFastlogo>{" "}
          </NavLink>
          <li>
            <NavLink to="/dashbord" className="flex items-center gap-2">
              <FaHome size={24} /> Home
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashbord/Myparcels"
              className="flex items-center gap-2"
            >
              <FaBoxOpen size={24} /> My Parcels
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashbord/paymentHistory"
              className="flex items-center gap-2"
            >
              <FaCreditCard size={24} /> Payment History
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/dashbord/Trackparcels"
              className="flex items-center gap-2"
            >
              <FaSearchLocation size={24} /> Track a Package
            </NavLink>
          </li>
          <li>
            <NavLink to="/dashbord/profile" className="flex items-center gap-2">
              <FaUserEdit size={24} /> Update Profile
            </NavLink>
          </li>
          {/* Riders Routers  */}
          {!roleLoading && role === "rider" && (
            <>
              <li>
                <NavLink to="/dashbord/PendingDeliveries">
                  {" "}
                  <FaTasks size={24} className="inline-block mr-2" />
                  Pending Deliveriys
                </NavLink>
              </li>
              <li>
                <NavLink to="/dashbord/ComplitedDelivery">
                  <FaCheckCircle  size={24} className="inline-block mr-2" />
                  Completed Deliveries
                </NavLink>
              </li>
              <li>
        <NavLink to="/dashbord/MyEarnings">
         <FaMoneyBillWave size={24} className="inline-block mr-2" />
         My Earnings
         </NavLink>
        </li>
            </>
          )}

          {/* Admin Router */}
          {!roleLoading && role === "admin" && (
            <>
              <li>
                <NavLink
                  to="/dashbord/AssindRider"
                  className="flex items-center gap-2"
                >
                  <FaMotorcycle size={24} /> Assign Riders
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashbord/ActiveRiders "
                  className="flex items-center gap-2"
                >
                  <IoBicycle size={24} /> Active Riders
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashbord/PendingRiders"
                  className="flex items-center gap-2"
                >
                  <FaUserCheck size={24} /> Pending Riders
                </NavLink>
              </li>
              <li>
                <NavLink
                  to="/dashbord/MakeAdmin"
                  className="flex items-center gap-2"
                >
                  <RiAdminFill size={24} /> MakeAdmin
                </NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default DasebordLayout;
