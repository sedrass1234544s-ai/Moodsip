import React from 'react';
import './Why_it_matters.css';
import { Link } from 'react-router-dom';

// 1. استيراد الصور الأربعة (تأكدي من وجود هذه الملفات في مجلد الصور لديكِ)
import assessmentImg from '../../assests/images/assessmentImg.jpg';
import pairingImg from '../../assests/images/pairingImg.jpg';
import archiveImg from '../../assests/images/archiveImg.jpg';
import curatedImg from '../../assests/images/curatedImg.jpg';

const WhyItMatters = () => {
  // 2. تخصيص الصورة المناسبة لكل كائن (Object) في المصفوفة
  const items = [
    { 
      id: 1, 
      title: "MINDFUL ASSESSMENT", 
      desc: "Decode your current emotional state through psychologically-driven questions. Our algorithm understands what you truly need right now.",
      img: assessmentImg // الصورة الأولى
    },
    { 
      id: 2, 
      title: "THE ART OF PAIRING", 
      desc: "Beyond just a drink—we match your specific mood with handpicked aromatic coffee and a book that resonates with your soul.",
      img: pairingImg // الصورة الثانية
    },
    { 
      id: 3, 
      title: "YOUR EMOTIONAL ARCHIVE", 
      desc: "Every test you take and every pairing you discover is saved, allowing you to reflect on your emotional growth over time.",
      img: archiveImg // الصورة الثالثة
    },
    { 
      id: 4, 
      title: "CURATED SUGGESTIONS", 
      desc: "Every coffee blend and literary masterpiece is carefully selected by experts to ensure the perfect balance for your well-being.",
      img: curatedImg // الصورة الرابعة
    },
  ];

  return (
    <section className="why-matters-section">
      <div className="main-wrapper">
        <h2 className="main-title" data-aos="fade-down">WHY IT MATTERS?</h2>

        <div className="content-stack">
          {items.map((item, index) => (
            <div 
              key={item.id} 
              className={`feature-row ${index % 2 !== 0 ? 'is-reverse' : ''}`}
              data-aos={index % 2 === 0 ? "fade-right" : "fade-left"}
              data-aos-duration="1200"
              data-aos-delay="100"
            >
              <div className="zigzag-box">
                <div 
                  className="inner-photo" 
                  /* هنا يتم عرض الصورة المخصصة لكل item تلقائياً */
                  style={{ backgroundImage: `url(${item.img})` }} 
                ></div>
              </div>

              <div className="text-container">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="footer-btns" data-aos="zoom-in" data-aos-delay="200">
          <Link to="/Moods" className="btn-action">Select your mood</Link>
          <Link to="/test" className="btn-action">Mood Test</Link>
        </div>
      </div>
    </section>
  );
};

export default WhyItMatters;