import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api from '../../services/api';
import DataTable from '../../components/DataTable';
import { formatDate } from '../../utils/formatDate';

export default function ManageCategories() {
  const [categories, setCategories] = useState([]);
  const location = useLocation();
  const [msg, setMsg] = useState(location.state?.msg || '');

  const loadCategories = () => {
    api.get('/categories').then((res) => setCategories(res.data));
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete?')) return;
    const res = await api.delete(`/categories/${id}`);
    setMsg(res.data.message);
    loadCategories();
  };

  const columns = [
    { key: 'idx', label: '#', render: (_, i) => i + 1 },
    { key: 'name', label: 'Category', render: (r) => r.categoryName },
    {
      key: 'status',
      label: 'Status',
      render: (r) =>
        r.status === 1 ? (
          <span className="btn btn-success btn-xs">Active</span>
        ) : (
          <span className="btn btn-danger btn-xs">Inactive</span>
        )
    },
    { key: 'createdAt', label: 'Creation Date', render: (r) => formatDate(r.createdAt) },
    { key: 'updatedAt', label: 'Updation Date', render: (r) => formatDate(r.updatedAt) },
    {
      key: 'action',
      label: 'Action',
      render: (r) => (
        <>
          <Link to={`/admin/edit-category/${r._id}`} className="btn btn-primary" style={{ marginRight: 6 }}>
            <i className="fa fa-edit"></i> Edit
          </Link>
          <button type="button" onClick={() => handleDelete(r._id)} className="btn btn-danger">
            <i className="fa fa-trash-o"></i> Delete
          </button>
        </>
      )
    }
  ];

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">Manage Categories</h4>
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
              <div className="panel-heading">Categories Listing</div>
              <div className="panel-body">
                <DataTable
                  columns={columns}
                  data={categories}
                  getSearchText={(r) => r.categoryName || ''}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
