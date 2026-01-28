import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../AuthContext';
import './Login.css';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const { user, isAuthenticated, login, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    console.log('Login page mounted');
    // Do not clear user or redirect automatically
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
      login(user);
      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true');
      }
      navigate('/');
    } else {
      setError('Invalid email or password');
    }
  };

  const handleSocialLogin = (provider) => {
    // Simulate social login
    const socialUser = {
      id: Date.now(),
      email: `${provider}@example.com`,
      name: `${provider} User`,
      provider: provider
    };
    
    login(socialUser);
    
    // Add to users list if not exists
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const existingUser = users.find(u => u.email === socialUser.email);
    if (!existingUser) {
      users.push({ ...socialUser, password: 'social' });
      localStorage.setItem('users', JSON.stringify(users));
    }
    
    navigate('/');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>Welcome Back</h2>
        <p className="login-subtitle">Sign in to your account</p>
        
        {/* User Status Indicator */}
        <div className="user-status">
          <span className={`status-indicator ${isAuthenticated ? 'status-active' : 'status-inactive'}`}>
            Status : {isAuthenticated ? 'Active' : 'Inactive'}
          </span>
          {isAuthenticated && user && (
            <span className="user-info"> Welcome, {user.name || user.email}</span>
          )}
        </div>

        {isAuthenticated ? (
          // Logged in view
          <div className="logged-in-view">
            <p>You are currently signed in</p>
            <button onClick={handleLogout} className="logout-btn">
              Sign Out
            </button>
          </div>
        ) : (
          // Login form
          <>
            {error && <div className="error-message">{error}</div>}
            
            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label htmlFor="email">Email Address</label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  placeholder="Enter your email"
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  placeholder="Enter your password"
                />
              </div>
              
              <div className="form-group checkbox-group">
                <label>
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  Remember me
                </label>
              </div>
              
              <button type="submit" className="login-btn">Sign In</button>
            </form>
            
            <div className="divider">
              <span>or continue with</span>
            </div>
            
            <div className="social-login">
              <button 
                className="social-btn google" 
                onClick={() => handleSocialLogin('Google')}
                type="button"
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" alt="Google" />
                Continue with Google
              </button>
              
              <button 
                className="social-btn facebook" 
                onClick={() => handleSocialLogin('Facebook')}
                type="button"
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/facebook.svg" alt="Facebook" />
                Continue with Facebook
              </button>
              
              <button 
                className="social-btn github" 
                onClick={() => handleSocialLogin('GitHub')}
                type="button"
              >
                <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/github.svg" alt="GitHub" />
                Continue with GitHub
              </button>
            </div>
          </>
        )}
        
        <p className="signup-link">
          Don't have an account? <Link to="/Signup">Sign up here</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
