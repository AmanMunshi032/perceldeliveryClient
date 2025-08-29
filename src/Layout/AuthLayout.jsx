import React from 'react';
import { Outlet } from 'react-router';
import img from '../assets/authImage.png'
import ProFastlogo from '../pages/Shared/PorFastLogo/ProFastlogo';
const AuthLayout = () => {
    return (
       <div className="  bg-base-200">
  <div className="hero-content flex-col lg:flex-row-reverse">
   <div className='flex-1  bg-[#FAFDF0] '>
     <img
      src={img}
      className="bg-[#FAFDF0] "
    />
   </div>
    <div className='flex-1'>
    <ProFastlogo></ProFastlogo> 
     <Outlet></Outlet>
    </div>
  </div>
</div>
    );
};

export default AuthLayout;