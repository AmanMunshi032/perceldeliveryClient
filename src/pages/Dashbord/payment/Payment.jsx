import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import React from 'react';
import Paymentform from './Paymentform';


const stripepromise = loadStripe(import.meta.env.VITE_payment_Key)
const Payment = () => {
    return (
       <Elements stripe={stripepromise}>
         <Paymentform></Paymentform>
       </Elements>
    );
};

export default Payment;