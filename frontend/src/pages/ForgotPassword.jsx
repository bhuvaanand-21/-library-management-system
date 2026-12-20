import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ForgotPassword() {
  const [emailId, setEmailId] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');
    if (newPassword !== confirmPassword) {
      setError('New Password and Confirm Password Field do not match !!');
      return;
    }
    try {
      const res = await api.post('/auth/forgot-password', {
        emailId,
        mobileNumber,
        newPassword
      });
      setMsg(res.data.message);
      setEmailId('');
      setMobileNumber('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Email id or Mobile no is invalid');
    }
  };

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">User Password Recovery</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6 col-sm-6 col-xs-12 col-md-offset-3">
            <div className="panel panel-info">
              <div className="panel-heading">LOGIN FORM</div>
              <div className="panel-body">
                {error && <div className="alert alert-danger">{error}</div>}
                {msg && <div className="alert alert-success">{msg}</div>}
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Enter Reg Email id</label>
                    <input
                      className="form-control"
                      type="email"
                      value={emailId}
                      onChange={(e) => setEmailId(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Enter Reg Mobile No</label>
                    <input
                      className="form-control"
                      type="text"
                      value={mobileNumber}
                      onChange={(e) => setMobileNumber(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Password</label>
                    <input
                      className="form-control"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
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
                  <button type="submit" className="btn btn-info">
                    Change Password
                  </button>{' '}
                  | <Link to="/">Login</Link>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
