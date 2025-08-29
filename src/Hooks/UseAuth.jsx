import React, { use } from 'react';
import { Authcontext } from '../Context/Authcontext';

const UseAuth = () => {
   const authinfo = use(Authcontext)
   return authinfo
};

export default UseAuth;