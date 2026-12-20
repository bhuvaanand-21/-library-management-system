import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api, { getBookImageUrl } from '../../services/api';

export default function IssueBook() {
  const navigate = useNavigate();
  const [studentId, setStudentId] = useState('');
  const [studentInfo, setStudentInfo] = useState(null);
  const [studentErr, setStudentErr] = useState('');
  const [bookQuery, setBookQuery] = useState('');
  const [bookMatches, setBookMatches] = useState([]);
  const [bookSearched, setBookSearched] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState('');
  const [remark, setRemark] = useState('');
  const [error, setError] = useState('');

  const lookupStudent = async () => {
    setStudentInfo(null);
    setStudentErr('');
    if (!studentId.trim()) return;
    try {
      const res = await api.get(`/issues/lookup-student/${encodeURIComponent(studentId.trim())}`);
      setStudentInfo(res.data);
    } catch (err) {
      setStudentErr(err.response?.data?.message || 'Invalid Student Id. Please Enter Valid Student id.');
    }
  };

  const lookupBook = async () => {
    setBookMatches([]);
    setSelectedBookId('');
    if (!bookQuery.trim()) {
      setBookSearched(false);
      return;
    }
    try {
      const res = await api.get(`/issues/lookup-book?query=${encodeURIComponent(bookQuery.trim())}`);
      setBookMatches(res.data);
      setBookSearched(true);
    } catch {
      setBookMatches([]);
      setBookSearched(true);
    }
  };

  const canSubmit =
    studentInfo &&
    studentInfo.status === 1 &&
    selectedBookId &&
    bookMatches.some((b) => b._id === selectedBookId && b.availableQty > 0);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.post('/issues', {
        studentId: studentInfo.studentId,
        bookId: selectedBookId,
        remark
      });
      navigate('/admin/manage-issued-books', { state: { msg: res.data.message } });
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong. Please try again');
    }
  };

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">Issue a New Book</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-md-10 col-sm-6 col-xs-12 col-md-offset-1">
            <div className="panel panel-info">
              <div className="panel-heading">Issue a New Book</div>
              <div className="panel-body">
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>
                      Student id<span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      placeholder="e.g. SID009"
                      value={studentId}
                      onChange={(e) => setStudentId(e.target.value)}
                      onBlur={lookupStudent}
                      required
                    />
                  </div>
                  <div className="form-group" style={{ fontSize: '16px' }}>
                    {studentErr && <span style={{ color: 'red' }}>{studentErr}</span>}
                    {studentInfo && studentInfo.status === 0 && (
                      <div>
                        <span style={{ color: 'red' }}>Student ID Blocked</span>
                        <br />
                        <b>Student Name - </b>
                        {studentInfo.fullName}
                      </div>
                    )}
                    {studentInfo && studentInfo.status === 1 && (
                      <div>
                        {studentInfo.fullName}
                        <br />
                        {studentInfo.emailId}
                        <br />
                        {studentInfo.mobileNumber}
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label>
                      ISBN Number or Book Title<span style={{ color: 'red' }}>*</span>
                    </label>
                    <input
                      className="form-control"
                      type="text"
                      placeholder="e.g. 222333 or Python"
                      value={bookQuery}
                      onChange={(e) => setBookQuery(e.target.value)}
                      onBlur={lookupBook}
                      required
                    />
                  </div>

                  <div className="form-group">
                    {bookSearched && bookMatches.length === 0 && (
                      <p>Record not found. Please try again.</p>
                    )}
                    {bookMatches.length > 0 && (
                      <div className="table-responsive">
                        <table className="table table-bordered">
                          <tbody>
                            <tr>
                              {bookMatches.map((book) => (
                                <th key={book._id} style={{ padding: '12px', verticalAlign: 'top' }}>
                                  <img
                                    src={getBookImageUrl(book.bookImage)}
                                    width="120"
                                    alt={book.bookName}
                                  />
                                  <br />
                                  {book.bookName}
                                  <br />
                                  {book.author?.authorName || '-'}
                                  <br />
                                  Book Quantity: {book.bookQty}
                                  <br />
                                  Available Book Quantity: {book.availableQty}
                                  <br />
                                  {book.availableQty <= 0 ? (
                                    <p style={{ color: 'red' }}>Book not available for issue.</p>
                                  ) : (
                                    <label style={{ cursor: 'pointer', marginTop: '6px' }}>
                                      <input
                                        type="radio"
                                        name="bookid"
                                        value={book._id}
                                        checked={selectedBookId === book._id}
                                        onChange={() => setSelectedBookId(book._id)}
                                        required
                                      />{' '}
                                      Select Book
                                    </label>
                                  )}
                                </th>
                              ))}
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>

                  <div className="form-group">
                    <label>
                      Remark<span style={{ color: 'red' }}>*</span>
                    </label>
                    <textarea
                      className="form-control"
                      value={remark}
                      onChange={(e) => setRemark(e.target.value)}
                      required
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-info" disabled={!canSubmit}>
                    Issue Book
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
