import React from 'react';
import { Link } from 'react-router-dom';
import '../SignIn/SignIn.css'; // نستخدم نفس ملف التنسيق لتوحيد الشكل

const ForgotPassword = () => {
  return (
    <div className="auth-container" data-aos="fade-in">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Reset Password</h2>
          <p>Enter the email associated with your account and we'll send an email with instructions.</p>
        </div>

        <form className="auth-form">
          <div className="input-group">
            <label>Email Address</label>
            <input type="email" placeholder="example@mail.com" required />
          </div>
          <button type="submit" className="auth-btn full">Send Instructions</button>
        </form>

        <div className="divider"><span>OR</span></div>

        <Link to="/signin" className="create-acc-outline">Back to Sign In</Link>
      </div>
    </div>
  );
};

export default ForgotPassword;