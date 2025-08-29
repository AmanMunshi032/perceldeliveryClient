import React from 'react';
import { Outlet } from 'react-router';
import Navber from '../pages/Shared/Navber/Navber';
import Footer from '../pages/Shared/Footer/Footer';

const Rootlayout = () => {
    return (
        <div>
        <Navber></Navber>
         <Outlet></Outlet> 
        
           <Footer></Footer>
        </div>
    );
};

export default Rootlayout;