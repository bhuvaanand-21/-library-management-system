import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { getBookImageUrl } from '../../services/api';

export default function ChangeBookImage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [bookName, setBookName] = useState('');
  const [bookImage, setBookImage] = useState('');
  const [newPic, setNewPic] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/books/${id}`).then((res) => {
      setBookName(res.data.bookName);
      setBookImage(res.data.bookImage);
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const formData = new FormData();
      formData.append('bookpic', newPic);
      const res = await api.put(`/books/${id}/image`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate('/admin/manage-books', { state: { msg: res.data.message } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update image');
    }
  };

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">Change Book Image</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12 col-sm-12 col-xs-12">
            <div className="panel panel-info">
              <div className="panel-heading">Book Info</div>
              <div className="panel-body">
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleSubmit}>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>Book Image</label>
                      <div>
                        <img src={getBookImageUrl(bookImage)} width="100" alt={bookName} />
                      </div>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>
                        Book Name<span style={{ color: 'red' }}>*</span>
                      </label>
                      <input className="form-control" type="text" value={bookName} readOnly />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>
                        Book Picture<span style={{ color: 'red' }}>*</span>
                      </label>
                      <input
                        className="form-control"
                        type="file"
                        accept=".jpg,.jpeg,.png,.gif"
                        onChange={(e) => setNewPic(e.target.files[0] || null)}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <button type="submit" className="btn btn-info">
                      Update
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
