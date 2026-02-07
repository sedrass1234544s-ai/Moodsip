import React, { useState, useEffect } from 'react';
import './nav.css';
import { NavLink, useNavigate } from 'react-router-dom'; 
import { FaSignInAlt, FaBars, FaTimes, FaHome, FaQuestionCircle, FaCoffee, FaEnvelope, FaInfoCircle, FaSignOutAlt, FaUser } from "react-icons/fa";
import { AiOutlineUserAdd } from "react-icons/ai";
import { useAuth } from '../../context/AuthContext';

function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const [isFooterVisible, setIsFooterVisible] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsFooterVisible(entry.isIntersecting);
      },
      { threshold: 0.1 }
    );
    const footer = document.querySelector('.moodsip-footer');
    if (footer) observer.observe(footer);
    return () => { if (footer) observer.unobserve(footer); };
  }, []);

  const handleLogout = async () => {
    await logout();
    setIsOpen(false);
    navigate('/SignIn');
  };

  // ستايل موحد لجميع العناصر (الروابط والأزرار) ليكون مثل Logout
  const commonLinkStyle = {
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  padding: '12px 20px',
  fontSize: '1rem',
  fontFamily: 'inherit',
  textDecoration: 'none'
};

  return (
    <nav className={`ms-navbar-container ${isOpen ? "nav-active" : ""} ${isFooterVisible ? "nav-hidden" : ""}`}>
      <div className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FaTimes /> : <FaBars />}
      </div>

      <div className={`nav-links ${isOpen ? "open" : ""}`}>
        <NavLink to="/" end onClick={() => setIsOpen(false)} style={commonLinkStyle} className="ms-nav-item">
           <FaHome className="nav-icon" /> <span>Home</span>
        </NavLink>
        <NavLink to="/test" onClick={() => setIsOpen(false)} style={commonLinkStyle} className="ms-nav-item">
           <FaQuestionCircle className="nav-icon" /> <span>Test</span>
        </NavLink>
        <NavLink to="/Moods" onClick={() => setIsOpen(false)} style={commonLinkStyle} className="ms-nav-item">
           <FaCoffee className="nav-icon" /> <span>Moods</span>
        </NavLink>
        <NavLink to="/Contact" onClick={() => setIsOpen(false)} style={commonLinkStyle} className="ms-nav-item">
           <FaEnvelope className="nav-icon" /> <span>Contact</span>
        </NavLink>
        <NavLink to="/About" onClick={() => setIsOpen(false)} style={commonLinkStyle} className="ms-nav-item">
           <FaInfoCircle className="nav-icon" /> <span>About</span>
        </NavLink>

        {user ? (
          <>
            <NavLink to="/dashboard" onClick={() => setIsOpen(false)} style={commonLinkStyle} className="ms-nav-item">
               <FaUser className="nav-icon" /> <span>Dashboard</span>
            </NavLink>
            <button onClick={handleLogout} style={commonLinkStyle} className="ms-nav-item">
               <FaSignOutAlt className="nav-icon" /> <span>Logout</span>
            </button>
          </>
        ) : (
          <>
            <NavLink to="/SignIn" onClick={() => setIsOpen(false)} style={commonLinkStyle} className="ms-nav-item">
               <FaSignInAlt className="nav-icon" /> <span>Sign In</span>
            </NavLink>
            <NavLink to="/Register" onClick={() => setIsOpen(false)} style={commonLinkStyle} className="ms-nav-item">
               <AiOutlineUserAdd className="nav-icon" /> <span>Register</span>
            </NavLink>
          </>
        )}
      </div>
    </nav>
  );
}

export default Nav;