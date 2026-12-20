import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../../services/api';
import DataTable from '../../components/DataTable';
import { formatDate } from '../../utils/formatDate';

export default function ManageIssuedBooks() {
  const [issues, setIssues] = useState([]);
  const location = useLocation();
  const [msg] = useState(location.state?.msg || '');

  useEffect(() => {
    api.get('/issues').then((res) => setIssues(res.data));
  }, []);

  const columns = [
    { key: 'idx', label: '#', render: (_, i) => i + 1 },
    { key: 'student', label: 'Student Name', render: (r) => r.student?.fullName || r.studentId },
    { key: 'book', label: 'Book Name', render: (r) => r.book?.bookName || '-' },
    { key: 'isbn', label: 'ISBN', render: (r) => r.book?.isbnNumber || '-' },
    { key: 'issuedDate', label: 'Issued Date', render: (r) => formatDate(r.issuesDate) },
    {
      key: 'returnDate',
      label: 'Return Date',
      render: (r) => (r.returnDate ? formatDate(r.returnDate) : 'Not Return Yet')
    },
    {
      key: 'action',
      label: 'Action',
      render: (r) => (
        <Link to={`/admin/update-issue-book/${r._id}`} className="btn btn-primary">
          <i className="fa fa-edit"></i> Edit
        </Link>
      )
    }
  ];

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">Manage Issued Books</h4>
          </div>
          {msg && (
            <div className="col-md-6">
              <div className="alert alert-success">
                <strong>Success :</strong> {msg}
              </div>
            </div>
          )}
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="panel panel-default">
              <div className="panel-heading">Issued Books</div>
              <div className="panel-body">
                <DataTable
                  columns={columns}
                  data={issues}
                  getSearchText={(r) =>
                    `${r.student?.fullName || ''} ${r.studentId} ${r.book?.bookName || ''} ${r.book?.isbnNumber || ''}`
                  }
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
