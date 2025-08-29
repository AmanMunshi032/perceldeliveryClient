 import Marquee from 'react-fast-marquee'
import logo1 from '../../../assets/brands/amazon.png'
 import logo2 from '../../../assets/brands/amazon_vector.png'
 import logo3 from '../../../assets/brands/casio.png'
 import logo4 from '../../../assets/brands/moonstar.png'
 import logo5 from '../../../assets/brands/randstad.png'
 import logo6 from '../../../assets/brands/start-people 1.png'
 import logo7 from '../../../assets/brands/start.png'

const ClientLogoSlider = () => {
  // Duplicate logos for seamless scrolling effect
  const scrollingLogos = [logo1,logo2, logo3,logo4,logo5 ,logo6,logo7];

  return (
    <div className="overflow-hidden whitespace-nowrap py-10 ">
      <h2 className='text-center mb-8 text-2xl font-bold'>We've helped thousands of sales teams</h2>
      <Marquee>
<div className="animate-scroll inline-block">
        {scrollingLogos.map((logo, index) => (
          <img
            key={index}
            src={logo}
            // alt={`Client logo ${index + 1}`}
            className=" h-4 w-auto inline-block mx-8"
          />
        ))}
      </div>
      </Marquee>
      
    </div>
  );
};

export default ClientLogoSlider;
