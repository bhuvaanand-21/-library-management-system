import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import api, { getBookImageUrl } from '../../services/api';
import DataTable from '../../components/DataTable';

export default function ManageBooks() {
  const [books, setBooks] = useState([]);
  const location = useLocation();
  const [msg, setMsg] = useState(location.state?.msg || '');

  const loadBooks = () => {
    api.get('/books').then((res) => setBooks(res.data));
  };

  useEffect(() => {
    loadBooks();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete?')) return;
    const res = await api.delete(`/books/${id}`);
    setMsg(res.data.message);
    loadBooks();
  };

  const columns = [
    { key: 'idx', label: '#', render: (_, i) => i + 1 },
    {
      key: 'name',
      label: 'Book Name',
      style: { width: '300px' },
      render: (r) => (
        <>
          <img src={getBookImageUrl(r.bookImage)} width="100" alt={r.bookName} />
          <br />
          <b>{r.bookName}</b>
        </>
      )
    },
    { key: 'cat', label: 'Category', render: (r) => r.category?.categoryName || '-' },
    { key: 'author', label: 'Author', render: (r) => r.author?.authorName || '-' },
    { key: 'isbn', label: 'ISBN', render: (r) => r.isbnNumber },
    { key: 'price', label: 'Price', render: (r) => r.bookPrice },
    {
      key: 'action',
      label: 'Action',
      render: (r) => (
        <>
          <Link to={`/admin/edit-book/${r._id}`} className="btn btn-primary" style={{ marginRight: 6 }}>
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
            <h4 className="header-line">Manage Books</h4>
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
              <div className="panel-heading">Books Listing</div>
              <div className="panel-body">
                <DataTable
                  columns={columns}
                  data={books}
                  getSearchText={(r) =>
                    `${r.bookName} ${r.category?.categoryName || ''} ${r.author?.authorName || ''} ${r.isbnNumber}`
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
