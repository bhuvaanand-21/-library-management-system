import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../services/api';
import DataTable from '../../components/DataTable';
import { formatDate } from '../../utils/formatDate';

export default function StudentHistory() {
  const { studentId } = useParams();
  const [history, setHistory] = useState([]);

  useEffect(() => {
    api.get(`/issues/student/${encodeURIComponent(studentId)}`).then((res) => setHistory(res.data));
  }, [studentId]);

  const columns = [
    { key: 'idx', label: '#', render: (_, i) => i + 1 },
    { key: 'sid', label: 'Student ID', render: (r) => r.studentId },
    { key: 'sname', label: 'Student Name', render: (r) => r.student?.fullName || '-' },
    { key: 'bname', label: 'Issued Book', render: (r) => r.book?.bookName || '-' },
    { key: 'idate', label: 'Issued Date', render: (r) => formatDate(r.issuesDate) },
    {
      key: 'rdate',
      label: 'Returned Date',
      render: (r) => (r.returnDate ? formatDate(r.returnDate) : 'Not returned yet')
    },
    {
      key: 'fine',
      label: 'Fine (if any)',
      render: (r) => (r.returnDate ? r.fine : 'Not returned yet')
    }
  ];

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">#{studentId} Book Issued History</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="panel panel-default">
              <div className="panel-heading">{studentId} Details</div>
              <div className="panel-body">
                <DataTable
                  columns={columns}
                  data={history}
                  getSearchText={(r) => `${r.book?.bookName || ''} ${r.student?.fullName || ''}`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
