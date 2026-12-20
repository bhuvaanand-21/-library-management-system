import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Signup() {
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [emailId, setEmailId] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [availability, setAvailability] = useState(null);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const checkAvailability = async () => {
    if (!emailId.trim()) {
      setAvailability(null);
      return;
    }
    try {
      const res = await api.post('/auth/check-email', { emailId });
      setAvailability(res.data);
    } catch {
      setAvailability(null);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');

    if (password !== confirmPassword) {
      setError('Password and Confirm Password Field do not match !!');
      return;
    }

    try {
      const res = await api.post('/auth/signup', {
        fullName,
        mobileNumber,
        emailId,
        password
      });
      setSuccessMsg(res.data.message);
      setFullName('');
      setMobileNumber('');
      setEmailId('');
      setPassword('');
      setConfirmPassword('');
      setAvailability(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again');
    }
  };

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">User Signup</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-md-9 col-md-offset-1">
            <div className="panel panel-danger">
              <div className="panel-heading">SIGNUP FORM</div>
              <div className="panel-body">
                {error && <div className="alert alert-danger">{error}</div>}
                {successMsg && (
                  <div className="alert alert-success">
                    {successMsg} — <Link to="/">Click here to Login</Link>
                  </div>
                )}
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Enter Full Name</label>
                    <input
                      className="form-control"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Mobile Number :</label>
                    <input
                      className="form-control"
                      type="text"
                      maxLength={10}
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Enter Email</label>
                    <input
                      className="form-control"
                      type="email"
                      value={emailId}
                      onChange={(e) => setEmailId(e.target.value)}
                      onBlur={checkAvailability}
                      required
                    />
                    {availability && (
                      <span
                        style={{
                          fontSize: '12px',
                          color: availability.available ? 'green' : 'red'
                        }}
                      >
                        {availability.message}
                      </span>
                    )}
                  </div>
                  <div className="form-group">
                    <label>Enter Password</label>
                    <input
                      className="form-control"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Confirm Password</label>
                    <input
                      className="form-control"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-danger"
                    disabled={availability && !availability.available}
                  >
                    Register Now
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
