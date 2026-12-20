import React, { useEffect, useState } from 'react';
import api from '../../services/api';
import DataTable from '../../components/DataTable';
import { formatDate } from '../../utils/formatDate';

export default function IssuedBooks() {
  const [issues, setIssues] = useState([]);

  useEffect(() => {
    api.get('/issues/my').then((res) => setIssues(res.data)).catch(() => {});
  }, []);

  const columns = [
    { key: 'idx', label: '#', render: (_, i) => i + 1 },
    { key: 'bookName', label: 'Book Name', render: (r) => r.book?.bookName || '-' },
    { key: 'isbn', label: 'ISBN', render: (r) => r.book?.isbnNumber || '-' },
    { key: 'issuedDate', label: 'Issued Date', render: (r) => formatDate(r.issuesDate) },
    {
      key: 'returnDate',
      label: 'Return Date',
      render: (r) =>
        r.returnDate ? (
          formatDate(r.returnDate)
        ) : (
          <span style={{ color: 'red' }}>Not Return Yet</span>
        )
    },
    { key: 'fine', label: 'Fine in (USD)', render: (r) => (r.fine !== null && r.fine !== undefined ? r.fine : '-') }
  ];

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">Manage Issued Books</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="panel panel-default">
              <div className="panel-heading">Issued Books</div>
              <div className="panel-body">
                <DataTable
                  columns={columns}
                  data={issues}
                  getSearchText={(r) => `${r.book?.bookName || ''} ${r.book?.isbnNumber || ''}`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
