import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

export default function UserDashboard() {
  const [stats, setStats] = useState({
    booksListed: 0,
    booksNotReturned: 0,
    totalIssuedBooks: 0
  });

  useEffect(() => {
    api.get('/dashboard/student').then((res) => setStats(res.data)).catch(() => {});
  }, []);

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">User DASHBOARD</h4>
          </div>
        </div>

        <div className="row">
          <Link to="/listed-books">
            <div className="col-md-4 col-sm-4 col-xs-6">
              <div className="alert alert-success back-widget-set text-center">
                <i className="fa fa-book fa-5x"></i>
                <h3>{stats.booksListed}</h3>
                Books Listed
              </div>
            </div>
          </Link>

          <div className="col-md-4 col-sm-4 col-xs-6">
            <div className="alert alert-warning back-widget-set text-center">
              <i className="fa fa-recycle fa-5x"></i>
              <h3>{stats.booksNotReturned}</h3>
              Books Not Returned Yet
            </div>
          </div>

          <Link to="/issued-books">
            <div className="col-md-4 col-sm-4 col-xs-6">
              <div className="alert alert-success back-widget-set text-center">
                <i className="fa fa-book fa-5x"></i>
                <h3>{stats.totalIssuedBooks}</h3>
                Total Issued Books
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
