import React from 'react';
import './mood_test.css';

import test from '../../assests/images/test.jpg';
import { Link } from 'react-router-dom';

const MoodTest = () => {
  return (
    <section className="mood-test-section">
      {/* الزر العلوي: يظهر بتأثير الزووم مع تأخير بسيط */}
      <div className="test-header" data-aos="zoom-in" data-aos-delay="200">
        <Link to="/test">
          <button className="test-badge">Take the mood test</button>
        </Link>
      </div>

      <div className="container test-container">
       
        <div className="test-content" data-aos="fade-right" data-aos-duration="1200">
          <span className="subtitle">Discover the science of brewing emotions</span>
          <h1 className="main-title">
           ONE QUIZ, <br /> ONE PERFECT PAIRING
          </h1>
          <p className="description">
           Take our sensory quiz to decode your current mood. 
    We will match your emotions with the perfect aromatic cup 
    and a book that speaks directly to your soul.
          </p>
        </div>

        {/* الصورة: تظهر من اليمين */}
        <div className="test-image" data-aos="fade-left" data-aos-duration="1200" data-aos-delay="300">
          <div className="image-placeholder">
            <img src={test} alt="Mood Test" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MoodTest;