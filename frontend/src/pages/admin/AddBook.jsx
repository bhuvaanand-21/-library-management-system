import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../services/api';

export default function AddBook() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [bookName, setBookName] = useState('');
  const [category, setCategory] = useState('');
  const [author, setAuthor] = useState('');
  const [isbnNumber, setIsbnNumber] = useState('');
  const [bookPrice, setBookPrice] = useState('');
  const [bookQty, setBookQty] = useState('');
  const [bookpic, setBookpic] = useState(null);
  const [isbnStatus, setIsbnStatus] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/categories?activeOnly=true').then((res) => setCategories(res.data));
    api.get('/authors').then((res) => setAuthors(res.data));
  }, []);

  const checkIsbn = async () => {
    if (!isbnNumber.trim()) {
      setIsbnStatus(null);
      return;
    }
    const res = await api.post('/books/check-isbn', { isbn: isbnNumber });
    setIsbnStatus(res.data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const formData = new FormData();
      formData.append('bookName', bookName);
      formData.append('category', category);
      formData.append('author', author);
      formData.append('isbnNumber', isbnNumber);
      formData.append('bookPrice', bookPrice);
      formData.append('bookQty', bookQty);
      if (bookpic) formData.append('bookpic', bookpic);

      const res = await api.post('/books', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      navigate('/admin/manage-books', { state: { msg: res.data.message } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add book');
    }
  };

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">Add Book</h4>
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
                      <label>
                        Book Name<span style={{ color: 'red' }}>*</span>
                      </label>
                      <input
                        className="form-control"
                        type="text"
                        value={bookName}
                        onChange={(e) => setBookName(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>
                        Category<span style={{ color: 'red' }}>*</span>
                      </label>
                      <select
                        className="form-control"
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        required
                      >
                        <option value="">Select Category</option>
                        {categories.map((c) => (
                          <option key={c._id} value={c._id}>
                            {c.categoryName}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>
                        Author<span style={{ color: 'red' }}>*</span>
                      </label>
                      <select
                        className="form-control"
                        value={author}
                        onChange={(e) => setAuthor(e.target.value)}
                        required
                      >
                        <option value="">Select Author</option>
                        {authors.map((a) => (
                          <option key={a._id} value={a._id}>
                            {a.authorName}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>
                        ISBN Number<span style={{ color: 'red' }}>*</span>
                      </label>
                      <input
                        className="form-control"
                        type="text"
                        value={isbnNumber}
                        onChange={(e) => setIsbnNumber(e.target.value)}
                        onBlur={checkIsbn}
                        required
                      />
                      <p className="help-block">
                        An ISBN is an International Standard Book Number. ISBN Must be unique
                      </p>
                      {isbnStatus && (
                        <span style={{ fontSize: '12px', color: isbnStatus.available ? 'green' : 'red' }}>
                          {isbnStatus.message}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>
                        Price<span style={{ color: 'red' }}>*</span>
                      </label>
                      <input
                        className="form-control"
                        type="number"
                        step="0.01"
                        value={bookPrice}
                        onChange={(e) => setBookPrice(e.target.value)}
                        required
                      />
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
                        onChange={(e) => setBookpic(e.target.files[0] || null)}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>
                        Book Quantity<span style={{ color: 'red' }}>*</span>
                      </label>
                      <input
                        className="form-control"
                        type="number"
                        min="0"
                        value={bookQty}
                        onChange={(e) => setBookQty(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="col-md-12">
                    <button
                      type="submit"
                      className="btn btn-info"
                      disabled={isbnStatus && !isbnStatus.available}
                    >
                      Submit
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
