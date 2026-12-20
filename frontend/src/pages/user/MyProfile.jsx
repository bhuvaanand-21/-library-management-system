import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { formatDate } from '../../utils/formatDate';

export default function MyProfile() {
  const [profile, setProfile] = useState(null);
  const [fullName, setFullName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [msg, setMsg] = useState('');
  const { updateUser } = useAuth();

  useEffect(() => {
    api.get('/auth/profile').then((res) => {
      setProfile(res.data);
      setFullName(res.data.fullName || '');
      setMobileNumber(res.data.mobileNumber || '');
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    const res = await api.put('/auth/profile', { fullName, mobileNumber });
    setProfile(res.data.student);
    updateUser({ fullName: res.data.student.fullName, mobileNumber: res.data.student.mobileNumber });
    setMsg(res.data.message);
  };

  if (!profile) return null;

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">My Profile</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-md-9 col-md-offset-1">
            <div className="panel panel-danger">
              <div className="panel-heading">My Profile</div>
              <div className="panel-body">
                {msg && <div className="alert alert-success">{msg}</div>}
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Student ID : </label> {profile.studentId}
                  </div>
                  <div className="form-group">
                    <label>Reg Date : </label> {formatDate(profile.createdAt)}
                  </div>
                  {profile.updatedAt && (
                    <div className="form-group">
                      <label>Last Updation Date : </label> {formatDate(profile.updatedAt)}
                    </div>
                  )}
                  <div className="form-group">
                    <label>Profile Status : </label>{' '}
                    {profile.status === 1 ? (
                      <span style={{ color: 'green' }}>Active</span>
                    ) : (
                      <span style={{ color: 'red' }}>Blocked</span>
                    )}
                  </div>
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
                    <input className="form-control" type="email" value={profile.emailId} readOnly />
                  </div>
                  <button type="submit" className="btn btn-primary">
                    Update Now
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
