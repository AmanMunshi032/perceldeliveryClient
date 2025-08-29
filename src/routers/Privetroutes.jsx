import React from 'react';
import { Navigate, useLocation } from 'react-router';
import UseAuth from '../Hooks/useAuth';


const Privetroutes = ({children}) => {
    const {user,loadin}=UseAuth()
    const location = useLocation()
    if(loadin){
        return <span className=" mt-72 mb-96 text-center loading-spinner loading-xl "></span>
    }
    if(!user){
      return <Navigate to='/Login' state={{from: location.pathname}}></Navigate>
    }
    return  children
      
};

export default Privetroutes;