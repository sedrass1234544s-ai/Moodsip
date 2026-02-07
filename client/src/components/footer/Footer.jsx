import React from 'react';
import './Footer.css';
import { FaInstagram, FaTwitter, FaLinkedin, FaCoffee } from 'react-icons/fa';
import logofooter from '../../assests/images/logofooter.jpg';
const Footer = () => {
  return (
    // الكلاس هنا هو 'moodsip-footer' وهو المحرك لاختفاء الناف بار
    <footer className="moodsip-footer">
      <div className="footer-content">
        <div className="footer-section brand-info">
          {logofooter && <img src={logofooter} alt="MoodSip Logo" className="footer-logo-image" />}
          {/* <h2 className="footer-logo">Mood<span>Sip</span> <FaCoffee className="coffee-icon" /></h2> */}
          <p className="footer-tagline">Where every sip tells a story, and every mood finds its book.</p>
        </div>

        <div className="footer-section footer-links">
          <h4>Explore</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/test">Mood Test</a></li>
            <li><a href="/moods">Discover Moods</a></li>
          </ul>
        </div>

        <div className="footer-section footer-social">
          <h4>Connect</h4>
          <div className="social-icons">
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaTwitter /></a>
            <a href="#"><FaLinkedin /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 MoodSip Project. Crafted with Passion for Coffee Lovers.</p>
      </div>
    </footer>
  );
};

export default Footer;