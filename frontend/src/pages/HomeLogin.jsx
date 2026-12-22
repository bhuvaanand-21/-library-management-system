import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api, { wakeBackend } from '../services/api';
import { useAuth } from '../context/AuthContext';

const SLIDES = ['/assets/img/1.jpg', '/assets/img/2.jpg', '/assets/img/3.jpg'];

export default function HomeLogin() {
  const [slideIdx, setSlideIdx] = useState(0);
  const [emailId, setEmailId] = useState('');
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

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SLIDES.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const res = await api.post('/auth/login', { emailId, password });
      loginSession(res.data.token, res.data.user);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid Details');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row">
          <div className="col-md-10 col-sm-8 col-xs-12 col-md-offset-1">
            <div id="carousel-example" className="carousel slide slide-bdr">
              <div className="carousel-inner">
                {SLIDES.map((src, i) => (
                  <div key={src} className={`item ${i === slideIdx ? 'active' : ''}`}>
                    <img src={src} alt={`Library Slide ${i + 1}`} style={{ width: '100%' }} />
                  </div>
                ))}
              </div>
              <ol className="carousel-indicators">
                {SLIDES.map((_, i) => (
                  <li
                    key={i}
                    className={i === slideIdx ? 'active' : ''}
                    onClick={() => setSlideIdx(i)}
                  ></li>
                ))}
              </ol>
              <a
                className="left carousel-control"
                href="#prev"
                onClick={(e) => {
                  e.preventDefault();
                  setSlideIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
                }}
              >
                <span className="glyphicon glyphicon-chevron-left"></span>
              </a>
              <a
                className="right carousel-control"
                href="#next"
                onClick={(e) => {
                  e.preventDefault();
                  setSlideIdx((prev) => (prev + 1) % SLIDES.length);
                }}
              >
                <span className="glyphicon glyphicon-chevron-right"></span>
              </a>
            </div>
          </div>
        </div>
        <hr />

        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">USER LOGIN FORM</h4>
          </div>
        </div>
        <a name="ulogin" id="ulogin"></a>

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
                    <label>Enter Email id</label>
                    <input
                      className="form-control"
                      type="text"
                      value={emailId}
                      onChange={(e) => setEmailId(e.target.value)}
                      required
                      autoComplete="off"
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
                      autoComplete="off"
                    />
                    <p className="help-block">
                      <Link to="/forgot-password">Forgot Password</Link>
                    </p>
                  </div>
                  <button type="submit" className="btn btn-info" disabled={loading}>
                    {loading ? 'LOGGING IN...' : 'LOGIN'}
                  </button>{' '}
                  | <Link to="/signup">Not Register Yet</Link>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
