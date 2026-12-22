import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { wakeBackend } from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function AdminLogin() {
  const [userName, setUserName] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [waking, setWaking] = useState(false);
  const { loginSession } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    const slowTimer = setTimeout(() => {
      if (active) setWaking(true);
    }, 1500);
    wakeBackend()
      .then(() => {
        if (active) setWaking(false);
      })
      .catch(() => {
        if (active) setWaking(false);
      })
      .finally(() => clearTimeout(slowTimer));
    return () => {
      active = false;
      clearTimeout(slowTimer);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/admin/login', { userName, password });
      loginSession(res.data.token, res.data.user);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid Details');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">ADMIN LOGIN FORM</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6 col-sm-6 col-xs-12 col-md-offset-3">
            <div className="panel panel-info">
              <div className="panel-heading">LOGIN FORM</div>
              <div className="panel-body">
                {waking && (
                  <div className="alert alert-info">
                    Waking up server (free tier cold start may take 20–40 seconds)...
                  </div>
                )}
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Enter Username</label>
                    <input
                      className="form-control"
                      type="text"
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Password</label>
                    <input
                      className="form-control"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-info" disabled={loading}>
                    {loading ? 'LOGGING IN...' : 'LOGIN'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
