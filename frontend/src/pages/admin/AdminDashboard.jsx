import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    booksListed: 0,
    booksNotReturned: 0,
    registeredUsers: 0,
    authorsListed: 0,
    listedCategories: 0
  });

  useEffect(() => {
    api.get('/dashboard/admin').then((res) => setStats(res.data)).catch(() => {});
  }, []);

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">ADMIN DASHBOARD</h4>
          </div>
        </div>

        <div className="row">
          <Link to="/admin/manage-books">
            <div className="col-md-3 col-sm-3 col-xs-6">
              <div className="alert alert-success back-widget-set text-center">
                <i className="fa fa-book fa-5x"></i>
                <h3>{stats.booksListed}</h3>
                Books Listed
              </div>
            </div>
          </Link>

          <Link to="/admin/manage-issued-books">
            <div className="col-md-3 col-sm-3 col-xs-6">
              <div className="alert alert-warning back-widget-set text-center">
                <i className="fa fa-recycle fa-5x"></i>
                <h3>{stats.booksNotReturned}</h3>
                Books Not Returned Yet
              </div>
            </div>
          </Link>

          <Link to="/admin/reg-students">
            <div className="col-md-3 col-sm-3 col-xs-6">
              <div className="alert alert-danger back-widget-set text-center">
                <i className="fa fa-users fa-5x"></i>
                <h3>{stats.registeredUsers}</h3>
                Registered Users
              </div>
            </div>
          </Link>

          <Link to="/admin/manage-authors">
            <div className="col-md-3 col-sm-3 col-xs-6">
              <div className="alert alert-success back-widget-set text-center">
                <i className="fa fa-user fa-5x"></i>
                <h3>{stats.authorsListed}</h3>
                Authors Listed
              </div>
            </div>
          </Link>
        </div>

        <div className="row">
          <Link to="/admin/manage-categories">
            <div className="col-md-3 col-sm-3 rscol-xs-6">
              <div className="alert alert-info back-widget-set text-center">
                <i className="fa fa-file-archive-o fa-5x"></i>
                <h3>{stats.listedCategories}</h3>
                Listed Categories
              </div>
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
}
