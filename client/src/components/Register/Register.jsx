import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './register.css';
import logofooter from '../../assests/images/logofooter.jpg';
const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordConfirmation, setPasswordConfirmation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRegister = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    if (password !== passwordConfirmation) {
      setError('Passwords do not match');
      setIsLoading(false);
      return;
    }

    try {
      await register({
        name: `${firstName} ${lastName}`.trim(),
        email,
        password,
        password_confirmation: passwordConfirmation,
      });
      navigate('/');
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="register-section">
      <div className="register-wrapper">
        
        {/* القسم الأيسر: نموذج البيانات */}
        <div className="register-card">
          <div className="card-header">
            <div className="header-circle"></div>
            <h2>Create an account</h2>
          </div>

          {error && <div className="error-message" style={{ color: 'red', marginBottom: '10px' }}>{error}</div>}

          <form className="register-form" onSubmit={handleRegister}>
            <div className="form-row">
              <div className="input-group">
                <label>First name</label>
                <input 
                  type="text" 
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label>Last name</label>
                <input 
                  type="text" 
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                />
              </div>
            </div>

            <div className="input-group full-width">
              <label>Email address</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-row">
              <div className="input-group">
                <label>Password</label>
                <input 
                  type="password" 
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
              <div className="input-group">
                <label>Confirm your password</label>
                <input 
                  type="password" 
                  required
                  value={passwordConfirmation}
                  onChange={(e) => setPasswordConfirmation(e.target.value)}
                />
              </div>
            </div>

            <p className="password-hint">
              Use 8 or more characters with a mix of letters, numbers & symbols
            </p>

            <div className="form-footer">
              <a href="/SignIn" className="login-link">log in instead</a>
              <button type="submit" className="submit-btn" disabled={isLoading}>
                {isLoading ? 'Creating...' : 'Create an account'}
              </button>
            </div>
          </form>

          <p className="terms-text">
            By continuing, you agree to the <a href="#">Terms of use</a> and <a href="#">Privacy Policy</a>.
          </p>
        </div>

        {/* القسم الأيمن: الصورة التوضيحية */}
        <div className="register-image-side">
          <div className="placeholder-image">
            <img src={logofooter} alt="MoodSip Logo" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default Register;