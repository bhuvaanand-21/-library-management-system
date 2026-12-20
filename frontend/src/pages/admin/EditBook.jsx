import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import api, { getBookImageUrl } from '../../services/api';

export default function EditBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [authors, setAuthors] = useState([]);
  const [bookName, setBookName] = useState('');
  const [category, setCategory] = useState('');
  const [author, setAuthor] = useState('');
  const [isbnNumber, setIsbnNumber] = useState('');
  const [bookPrice, setBookPrice] = useState('');
  const [bookQty, setBookQty] = useState('');
  const [bookImage, setBookImage] = useState('');

  useEffect(() => {
    Promise.all([
      api.get(`/books/${id}`),
      api.get('/categories?activeOnly=true'),
      api.get('/authors')
    ]).then(([bookRes, catRes, authRes]) => {
      const b = bookRes.data;
      setBookName(b.bookName);
      setCategory(b.category?._id || '');
      setAuthor(b.author?._id || '');
      setIsbnNumber(b.isbnNumber);
      setBookPrice(b.bookPrice);
      setBookQty(b.bookQty);
      setBookImage(b.bookImage);
      setCategories(catRes.data);
      setAuthors(authRes.data);
    });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await api.put(`/books/${id}`, {
      bookName,
      category,
      author,
      bookPrice,
      bookQty
    });
    navigate('/admin/manage-books', { state: { msg: res.data.message } });
  };

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">Edit Book</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12 col-sm-12 col-xs-12">
            <div className="panel panel-info">
              <div className="panel-heading">Book Info</div>
              <div className="panel-body">
                <form onSubmit={handleSubmit}>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>Book Image</label>
                      <div>
                        <img src={getBookImageUrl(bookImage)} width="100" alt={bookName} />{' '}
                        <Link to={`/admin/change-bookimg/${id}`}>Change Book Image</Link>
                      </div>
                    </div>
                  </div>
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
                      <input className="form-control" type="text" value={isbnNumber} readOnly />
                      <p className="help-block">
                        An ISBN is an International Standard Book Number. ISBN Must be unique
                      </p>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="form-group">
                      <label>
                        Price in USD<span style={{ color: 'red' }}>*</span>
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
