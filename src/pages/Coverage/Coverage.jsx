import React from 'react';
import Bangladeshmap from './Bangladeshmap';
import { useLoaderData } from 'react-router';


const Coverage = () => {
  const serviceCenters=useLoaderData()
  console.log(serviceCenters)
    return (
        <div className='w-full  px-4 py-10'>
         <Bangladeshmap serviceCenters={serviceCenters}></Bangladeshmap>
        </div>
    );
};

export default Coverage;