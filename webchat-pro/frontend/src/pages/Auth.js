import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginUser, registerUser, clearError } from '../../store/slices/authSlice';
import './Auth.css';

const Auth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user, loading, error } = useSelector((s) => s.auth);
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  useEffect(() => {
    if (user) navigate('/');
    return () => dispatch(clearError());
  }, [user, navigate, dispatch]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      dispatch(loginUser({ email: form.email, password: form.password }));
    } else {
      dispatch(registerUser(form));
    }
  };

  const fillDemo = (email, password) => setForm({ ...form, email, password });

  return (
    <div className="auth-page">
      <div className="auth-glow" />
      <div className="auth-card">
        {/* Logo */}
        <div className="auth-logo">
          <div className="auth-logo-icon">💬</div>
          <div className="auth-logo-text">Web<span>Chat</span> Pro</div>
        </div>

        <h1 className="auth-title">{isLogin ? 'Welcome back' : 'Create account'}</h1>
        <p className="auth-subtitle">
          {isLogin ? 'Sign in to start chatting' : 'Join and start real-time conversations'}
        </p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                className="form-input"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="Aditya Pratap Singh"
                required={!isLogin}
              />
            </div>
          )}
          <div className="form-group">
            <label className="form-label">Email address</label>
            <input
              className="form-input"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="aditya@webchat.com"
              required
            />
          </div>
          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              className="form-input"
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="••••••••"
              required
            />
          </div>

          <button className="btn btn-primary btn-full auth-btn" type="submit" disabled={loading}>
            {loading ? 'Please wait…' : isLogin ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="auth-switch">
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
          <span onClick={() => { setIsLogin(!isLogin); dispatch(clearError()); }}>
            {isLogin ? ' Register' : ' Sign in'}
          </span>
        </div>

        {isLogin && (
          <div className="auth-demo">
            <p>Demo accounts — click to fill:</p>
            <div className="demo-accounts">
              {[
                { name: 'Aditya', email: 'aditya@webchat.com', pwd: 'aditya123' },
                { name: 'Priya',  email: 'priya@webchat.com',  pwd: 'priya123'  },
                { name: 'Rahul',  email: 'rahul@webchat.com',  pwd: 'rahul123'  },
              ].map((d) => (
                <button
                  key={d.name}
                  className="demo-chip"
                  onClick={() => fillDemo(d.email, d.pwd)}
                >
                  {d.name}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Auth;
