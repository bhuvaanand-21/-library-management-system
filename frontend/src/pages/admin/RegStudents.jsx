import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import DataTable from '../../components/DataTable';
import { formatDate } from '../../utils/formatDate';

export default function RegStudents() {
  const [students, setStudents] = useState([]);

  const loadStudents = () => {
    api.get('/students').then((res) => setStudents(res.data));
  };

  useEffect(() => {
    loadStudents();
  }, []);

  const toggleStatus = async (student) => {
    const nextStatus = student.status === 1 ? 0 : 1;
    const confirmMsg =
      nextStatus === 0
        ? 'Are you sure you want to block this student?'
        : 'Are you sure you want to active this student?';
    if (!window.confirm(confirmMsg)) return;
    await api.put(`/students/${student._id}/status`, { status: nextStatus });
    loadStudents();
  };

  const columns = [
    { key: 'idx', label: '#', render: (_, i) => i + 1 },
    { key: 'sid', label: 'Student ID', render: (r) => r.studentId },
    { key: 'name', label: 'Student Name', render: (r) => r.fullName },
    { key: 'email', label: 'Email id', render: (r) => r.emailId },
    { key: 'mobile', label: 'Mobile Number', render: (r) => r.mobileNumber },
    { key: 'reg', label: 'Reg Date', render: (r) => formatDate(r.createdAt) },
    { key: 'status', label: 'Status', render: (r) => (r.status === 1 ? 'Active' : 'Blocked') },
    {
      key: 'action',
      label: 'Action',
      render: (r) => (
        <>
          {r.status === 1 ? (
            <button
              type="button"
              className="btn btn-danger"
              style={{ marginRight: 6 }}
              onClick={() => toggleStatus(r)}
            >
              Inactive
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              style={{ marginRight: 6 }}
              onClick={() => toggleStatus(r)}
            >
              Active
            </button>
          )}
          <Link to={`/admin/student-history/${r.studentId}`} className="btn btn-success">
            Details
          </Link>
        </>
      )
    }
  ];

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">Manage Reg Students</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="panel panel-default">
              <div className="panel-heading">Reg Students</div>
              <div className="panel-body">
                <DataTable
                  columns={columns}
                  data={students}
                  getSearchText={(r) => `${r.studentId} ${r.fullName} ${r.emailId} ${r.mobileNumber}`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
