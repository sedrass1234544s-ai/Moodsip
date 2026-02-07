import React from 'react';
import './testPage.css'; // تأكدي من تسمية ملف CSS بشكل صحيح
import { Link } from 'react-router-dom';

// استيراد صورة الخلفية الرئيسية للصفحة

import quiz from '../../assests/images/quiz.jpg'; // استبدلي هذا بمسار صورة اللغز/المفتاح

const TestPage = () => {
  return (
    <section 
      className="test-page-wrapper" 
      style={{ backgroundImage: `url(${quiz})` }} // تطبيق صورة الخلفية هنا
    >
      <div className="test-hero-container" data-aos="fade-up" data-aos-duration="1000">
        {/* يمكنك إضافة mini-nav هنا إذا أردتِ، أو إزالته */}
      

        <div className="test-hero-content">
          {/* هنا يتم عرض الصورة الرئيسية للصفحة */}
          <div 
            className="image-main-placeholder" 
            style={{ backgroundImage: `url(${quiz})` }}
          ></div>

          {/* العنوان الرئيسي */}
          <h1 className="hero-title">
            YOUR MOOD IS A PUZZLE, <br /> LET US SOLVE IT.
          </h1>

          {/* الوصف */}
          <p className="hero-description">
            Take our sensory quiz to decode your current mood. 
            We will match your emotions with the perfect aromatic cup 
            and a book that speaks directly to your soul.
          </p>

          {/* زر بدء الاختبار */}
          <Link to="/questiontest" className="start-test-btn">
            TAKE THE MOOD TEST
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TestPage;