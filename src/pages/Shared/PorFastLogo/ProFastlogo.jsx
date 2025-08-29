import React from 'react';
import logo from '../../../assets/logo.png'
const ProFastlogo = () => {
    return (
        <div className='flex  items-end'>
          <img className='mb-2 '  src={logo} alt="" />  
          <p className=' -ml-4 text-3xl  font-extrabold'>Profast</p>
        </div>
    );
};

export default ProFastlogo;