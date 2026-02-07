import React from "react";
import logohome from '../../assests/images/logohome.jpg'
import "./home.css";
import HomeSocials from "./HomeSocials";
import { Link } from "react-router-dom";

function Home() {
  // دالة تحريك الشاشة
  const handleScroll = (e) => {
    e.preventDefault(); 
    window.scrollBy({
      top: window.innerHeight, // ينزل بمقدار طول الشاشة الظاهرة
      behavior: "smooth"
    });
  }; // <--- هذا القوس كان مفقوداً في كودك

  return (
    <section className="home">
      <div className="container home-container">
        <div className="home-content "  data-aos="fade-up" data-aos-duration="1200">
          <h4>ELEVATE YOUR MOOD WITH EVERY SIP</h4>
          <h1>DISCOVER THE PERFECT COFFEE FOR YOUR CURRENT VIBE</h1>
          <h4 className="text-light">
             Explore our unique pairings of coffee and books tailored to your emotional state.
          </h4>

          <div className="btns">
            <Link to="/moods" className="btn">DISCOVER MOODS</Link>
            <Link to="/test" className="btn btn-primary">Mood test</Link>
          </div>
        </div>

        <div className="home-image">
          <img src={logohome} alt="Coffee"data-aos="fade-down" data-aos-duration="3000" />
        </div>

        {/* الزر الآن يعمل كمحرك للشاشة */}
        <a href="#!" onClick={handleScroll} className="scroll-down">
          scroll down
        </a>
        
        <HomeSocials />
      </div>
    </section>
  );
}

export default Home;