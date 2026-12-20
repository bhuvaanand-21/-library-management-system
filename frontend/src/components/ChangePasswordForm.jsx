import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function ChangePasswordForm({ title, endpoint, allowUsernameChange = false }) {
  const { user, updateUser } = useAuth();
  const [newUserName, setNewUserName] = useState(user?.userName || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    if (allowUsernameChange && user?.userName) {
      setNewUserName(user.userName);
    }
  }, [allowUsernameChange, user?.userName]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMsg('');

    if (newPassword && newPassword !== confirmPassword) {
      setError('New Password and Confirm Password Field do not match !!');
      return;
    }
    if (!allowUsernameChange && !newPassword) {
      setError('Please enter a new password');
      return;
    }
    if (allowUsernameChange && !newUserName.trim() && !newPassword) {
      setError('Please enter a username or new password');
      return;
    }

    try {
      const payload = { currentPassword };
      if (newPassword) payload.newPassword = newPassword;
      if (allowUsernameChange && newUserName.trim()) {
        payload.newUserName = newUserName.trim();
      }
      const res = await api.put(endpoint, payload);
      if (res.data.user?.userName) {
        updateUser({ userName: res.data.user.userName });
      }
      setMsg(res.data.message);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update credentials');
    }
  };

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">{title}</h4>
          </div>
        </div>
        {error && (
          <div className="errorWrap">
            <strong>ERROR</strong>: {error}
          </div>
        )}
        {msg && (
          <div className="succWrap">
            <strong>SUCCESS</strong>: {msg}
          </div>
        )}
        <div className="row">
          <div className="col-md-6 col-sm-6 col-xs-12 col-md-offset-3">
            <div className="panel panel-info">
              <div className="panel-heading">
                {allowUsernameChange ? 'Change Username & Password' : 'Change Password'}
              </div>
              <div className="panel-body">
                <form onSubmit={handleSubmit}>
                  {allowUsernameChange && (
                    <div className="form-group">
                      <label>Admin Username</label>
                      <input
                        className="form-control"
                        type="text"
                        value={newUserName}
                        onChange={(e) => setNewUserName(e.target.value)}
                        required
                      />
                    </div>
                  )}
                  <div className="form-group">
                    <label>Current Password</label>
                    <input
                      className="form-control"
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>{allowUsernameChange ? 'New Password (optional if only changing username)' : 'Enter Password'}</label>
                    <input
                      className="form-control"
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      required={!allowUsernameChange}
                    />
                  </div>
                  <div className="form-group">
                    <label>Confirm Password</label>
                    <input
                      className="form-control"
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      required={!allowUsernameChange || Boolean(newPassword)}
                    />
                  </div>
                  <button type="submit" className="btn btn-info">
                    Update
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
