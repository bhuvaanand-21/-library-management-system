import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../services/api';

export default function AuthorForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();
  const [authorName, setAuthorName] = useState('');

  useEffect(() => {
    if (isEdit) {
      api.get(`/authors/${id}`).then((res) => setAuthorName(res.data.authorName));
    } else {
      setAuthorName('');
    }
  }, [id, isEdit]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isEdit) {
      const res = await api.put(`/authors/${id}`, { authorName });
      navigate('/admin/manage-authors', { state: { msg: res.data.message } });
    } else {
      const res = await api.post('/authors', { authorName });
      navigate('/admin/manage-authors', { state: { msg: res.data.message } });
    }
  };

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">{isEdit ? 'Edit Author' : 'Add Author'}</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-md-6 col-sm-6 col-xs-12 col-md-offset-3">
            <div className="panel panel-info">
              <div className="panel-heading">Author Info</div>
              <div className="panel-body">
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Author Name</label>
                    <input
                      className="form-control"
                      type="text"
                      value={authorName}
                      onChange={(e) => setAuthorName(e.target.value)}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-info">
                    {isEdit ? 'Update' : 'Add'}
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
