import React from 'react';
import location  from '../../../assets/location-merchant.png'

const BecomeMerchant = () => {
    return (
      <div data-aos="fade-up"   data-aos-duration="3000" className=" bg-no-repeat bg-[#03373D] bg-[url('assets/be-a-merchant-bg.png')] text-white rounded-4xl p-20">
  <div className="hero-content flex-col lg:flex-row-reverse">
    <img
      src={location}
      className="max-w-sm rounded-lg shadow-2xl"
    />
    <div>
      <h1 className="text-5xl font-bold">Merchant and Customer Satisfaction is Our First Priority</h1>
      <p className="py-6">
       We offer the lowest delivery charge with the highest value along with 100% safety of your product. Pathao courier delivers your parcels in every corner of Bangladesh right on time.
      </p>

      <button className="px-5 py-2 rounded-2xl text-black font-semibold bg-[#CAEB66]">Become a Merchant</button>
      <button className="px-5 py-2 rounded-2xl border-2 font-semibold mx-6 text-[#CAEB66]">Earn with Profast Couriert</button>
    </div>
  </div>
</div>
    );
};

export default BecomeMerchant;