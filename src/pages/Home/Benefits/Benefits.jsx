import React, {  } from "react";
import  deleveryboy from '../../../assets/Group 4.png'
import   Trakin  from '../../../assets/boy.png'

const data = [
  {
    id: 1,
    title: "Live Parcel Tracking",
    description:
      "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipment's journey and get instant status updates for complete peace of mind.",
    image: Trakin ,
  },
  {
    id: 2,
    title: "100% Safe Delivery",
    description:
      "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
    image:deleveryboy  ,
  },
  {
    id: 3,
    title: "24/7 Call Center Support",
    description:
      "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
    image: deleveryboy ,
  },
];

const Benefits = () => {
//   const [openId, setOpenId] = useState(null);

  return (
    <>
   <div className=" divider border-dotted "></div>

    <div   className="px-4 py-10 md:px-16 ">
      <h2 className="text-3xl font-bold text-center mb-10">Our Benefits</h2>
      <div className="flex flex-col gap-6 ">
        {data.map((item) => (
          <div 
           data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2000"
            key={item.id}
            className="card rounded-2xl lg:card-side bg-base-100 shadow-md transition-all duration-300"   
          >
            <figure className="w-full lg:w-1/3 p-6">
              <img src={item.image} alt={item.title} className="rounded-2xl" />
            </figure>
             <div className="divider divider-horizontal divider-start"></div>
          <div className="flex  justify-center items-center">
              <div className="card-body w-full lg:w-2/3">
              <h3 className="card-title text-lg font-semibold">{item.title}</h3>
                <p className=" text-base text-gray-600">{item.description}</p>
            </div>
          </div>
          </div>
        ))}
      </div>
    </div>
    </>
  );
};

export default Benefits;
