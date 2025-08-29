import React from 'react';
import { Link, NavLink } from 'react-router';
import ProFastlogo from '../PorFastLogo/ProFastlogo';
import UseAuth from '../../../hooks/useAuth';

const Navber = () => {
  const {user,Logout}=UseAuth()
   const handelLogout =  ()=>{
     Logout()
     .then (res=>console.log(res))
     .catch(error => console.log(error))
   }
const navitems = <>
 <li><NavLink to='/'>Home</NavLink></li>
 <li><NavLink to='/Coverage'>Coverage</NavLink></li>
 <li><NavLink to='/Sendpersel'>Pricing</NavLink></li>
 {
  user && <>
  <li><NavLink to='/dashbord'>Dashbord</NavLink></li>
  </>
 }
 <li><NavLink to='/BeARider'>Be a Rider</NavLink></li>
 <li><NavLink to='/About'>About us</NavLink></li>
    
</>
    return (
      <div className="navbar bg-base-100 shadow-sm rounded-md ">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={0}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {navitems}
      </ul>
    </div>
 
        <ProFastlogo></ProFastlogo>
  
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
     {navitems}
    </ul>
  </div>
  <div className=" navbar-end">
 {
  user?  
    <button onClick={handelLogout} className='btn bg-[#CAEB66]'>Logout</button>
   :<>
  
      <Link to='/Login'>
    <button className='btn text-xl text-gray-500 mr-4'>Sign In</button>
    </Link>
<Link to='/Register'>
 <button className='btn text-xl text-gray-500 bg-[#CAEB66]'>Sign UP</button>
</Link>
  </>
 }

  </div>
</div>
    );
};

export default Navber;