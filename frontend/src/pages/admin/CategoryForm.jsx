import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';

export default function CategoryForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [categoryName, setCategoryName] = useState('');
  const [status, setStatus] = useState(1);

  useEffect(() => {
    if (isEdit) {
      api.get(`/categories/${id}`).then((res) => {
        setCategoryName(res.data.categoryName);
        setStatus(res.data.status);
      });
    } else {
      setCategoryName('');
      setStatus(1);
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isEdit) {
      const res = await api.put(`/categories/${id}`, { categoryName, status });
      navigate('/admin/manage-categories', { state: { msg: res.data.message } });
    } else {
      const res = await api.post('/categories', { categoryName, status });
      navigate('/admin/manage-categories', { state: { msg: res.data.message } });
    }
  };

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">{isEdit ? 'Edit category' : 'Add category'}</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6 col-sm-6 col-xs-12 col-md-offset-3">
            <div className="panel panel-info">
              <div className="panel-heading">Category Info</div>
              <div className="panel-body">
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Category Name</label>
                    <input
                      className="form-control"
                      type="text"
                      value={categoryName}
                      onChange={(e) => setCategoryName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Status</label>
                    <div className="radio">
                      <label>
                        <input
                          type="radio"
                          name="status"
                          value={1}
                          checked={status === 1}
                          onChange={() => setStatus(1)}
                        />
                        Active
                      </label>
                    </div>
                    <div className="radio">
                      <label>
                        <input
                          type="radio"
                          name="status"
                          value={0}
                          checked={status === 0}
                          onChange={() => setStatus(0)}
                        />
                        Inactive
                      </label>
                    </div>
                  </div>
                  <button type="submit" className="btn btn-info">
                    {isEdit ? 'Update' : 'Create'}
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
