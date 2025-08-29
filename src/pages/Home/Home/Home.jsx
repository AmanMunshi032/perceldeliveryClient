import React from 'react';
import Banner from '../Banner/Banner';
import ServiceSection from '../ServiceSection/ServiceSection';
import ClientLogoSlider from '../ClientLogoSlider/ClientLogoSlider';
import Benefits from '../Benefits/Benefits';
import BecomeMerchant from '../BecomMerchant/BecomeMerchant';


const Home = () => {
    return (
        <div>
            <div className='mt-12'>
                <Banner></Banner>
            </div>
             <ServiceSection></ServiceSection>
            <ClientLogoSlider></ClientLogoSlider>
           <Benefits></Benefits>
           <BecomeMerchant></BecomeMerchant>
           
        </div>
    );
};

export default Home;