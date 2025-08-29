import {
  FaTruck,
  FaGlobeAsia,
  FaWarehouse,
  FaMoneyBillWave,
  FaBuilding,
  FaUndoAlt,
} from "react-icons/fa";

const iconMap = {
  "Express & Standard Delivery": <FaTruck className="text-4xl text-primary" />,
  "Nationwide Delivery": <FaGlobeAsia className="text-4xl text-primary" />,
  "Fulfillment Solution": <FaWarehouse className="text-4xl text-primary" />,
  "Cash on Home Delivery": <FaMoneyBillWave className="text-4xl text-primary" />,
  "Corporate Service / Contract In Logistics": <FaBuilding className="text-4xl text-primary" />,
  "Parcel Return": <FaUndoAlt className="text-4xl text-primary" />,
};

const ServiceCard = ({ title, description }) => {
  return (
    <div className=" card  bg-base-100 shadow-md cursor-pointer hover:bg-[#CAEB66] transition-all ">
      <div className="card-body items-center text-center">
        {iconMap[title]}
        <h2 className="card-title mt-3 text-4xl lg:text-lg">{title}</h2>
        <p className="text-gray-600 lg:text-sm text-3xl">{description}</p>
      </div>
    </div>
  );
};

export default ServiceCard;
