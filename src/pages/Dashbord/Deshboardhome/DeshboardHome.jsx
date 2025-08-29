import React from 'react';
import useUserRole from '../../../Hooks/UseUserRole';
import Loading from '../../../components/Loading/Loading';
import Deshboardrider from './Deshboardrider';
import DeshboadUser from './DeshboadUser';
import DeshboardAdmin from './deshboardAdmin';
import Forbidden from '../../Forbated/Forbated';

const DeshboardHome = () => {
    const {role,roleLoading}=useUserRole()
    if(roleLoading){
        return <Loading></Loading>
    }
    if(role ==="user"){
        return <DeshboadUser></DeshboadUser>
    }
    else if(role ==='rider'){
        return <Deshboardrider></Deshboardrider>
    }
    else if (role ==="admin"){
        return <DeshboardAdmin></DeshboardAdmin>
    }
    else{
        return <Forbidden></Forbidden>
    }
     
};

export default DeshboardHome;