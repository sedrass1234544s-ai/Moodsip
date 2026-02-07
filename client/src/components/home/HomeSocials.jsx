import React from 'react';
import { FaFacebook, FaWhatsapp, FaInstagramSquare } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import './home.css';

function HomeSocials() {
  return (
    <div className='home-socials'>
        {/* الأيقونة الأولى: تظهر بعد 600ms */}
        <a href="https://www.facebook.com/" target="_blank" rel="noreferrer" 
           data-aos="fade-right" data-aos-delay="600">
           <FaFacebook />
        </a>

        {/* الأيقونة الثانية: تظهر بعد 800ms */}
        <a href="https://www.whatsapp.com/" target="_blank" rel="noreferrer" 
           data-aos="fade-right" data-aos-delay="800">
           <FaWhatsapp />
        </a>

        {/* الأيقونة الثالثة: تظهر بعد 1000ms */}
        <a href="https://www.instagram.com/" target="_blank" rel="noreferrer" 
           data-aos="fade-right" data-aos-delay="1000">
           <FaInstagramSquare />
        </a>

        {/* الأيقونة الرابعة: تظهر بعد 1200ms */}
        <a href="https://www.gmail.com/" target="_blank" rel="noreferrer" 
           data-aos="fade-right" data-aos-delay="1200">
           <MdOutlineEmail />
        </a>
    </div>
  )
}

export default HomeSocials;