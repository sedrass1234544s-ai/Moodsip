import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './SignIn.css';
import logofooter from '../../assests/images/logofooter.jpg';

const SignIn = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await login({ email, password });
      navigate('/');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Login failed. Please check your credentials.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <div className="circle-avatar"></div>
          <h2>Sign in</h2>
        </div>
        
        {error && <div className="error-message">{error}</div>}
        
        <form className="auth-form" onSubmit={handleLogin}>
          <div className="input-group">
            <label>Email</label>
            <input 
              type="email" 
              required 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <div className="label-with-icon">
              <label>Your password</label>
            </div>
            <input 
              type="password" 
              required 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="auth-btn full" disabled={isLoading}>
            {isLoading ? <div className="spinner"></div> : "Log in"}
          </button>
        </form>

        <p className="terms">
          By continuing, you agree to the <a href="#">Terms of use</a> and <a href="#">Privacy Policy</a>.
        </p>

        <div className="auth-footer-links">
          <Link to="/help">Other issue with sign in</Link>
          <Link to="/forgot-password">Forget your password</Link>
        </div>

        <div className="divider">
          <span>New to our community</span>
        </div>

        <Link to="/register" className="create-acc-outline">Create an account</Link>
      </div>

      <div className="auth-image-side register-image-side">
          <img src={logofooter} alt="MoodSip Logo" className="floating-auth-img" />
      </div>
    </div>
  );
};

export default SignIn;