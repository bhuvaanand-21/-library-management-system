import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api, { getBookImageUrl } from '../../services/api';
import { formatDate } from '../../utils/formatDate';

export default function UpdateIssuedBook() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [issue, setIssue] = useState(null);
  const [fine, setFine] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/issues/${id}`).then((res) => setIssue(res.data));
  }, [id]);

  const handleReturn = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await api.put(`/issues/${id}/return`, { fine });
      navigate('/admin/manage-issued-books', { state: { msg: res.data.message } });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to return book');
    }
  };

  if (!issue) return null;

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">Issued Book Details</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-md-10 col-sm-6 col-xs-12 col-md-offset-1">
            <div className="panel panel-info">
              <div className="panel-heading">Issued Book Details</div>
              <div className="panel-body">
                {error && <div className="alert alert-danger">{error}</div>}
                <form onSubmit={handleReturn}>
                  <h4>Student Details</h4>
                  <hr />
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Student ID :</label> {issue.student?.studentId || issue.studentId}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Student Name :</label> {issue.student?.fullName || '-'}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Student Email Id :</label> {issue.student?.emailId || '-'}
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Student Contact No :</label> {issue.student?.mobileNumber || '-'}
                      </div>
                    </div>
                  </div>

                  <h4>Book Details</h4>
                  <hr />
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Book Image :</label>{' '}
                        <img
                          src={getBookImageUrl(issue.book?.bookImage)}
                          width="120"
                          alt={issue.book?.bookName}
                        />
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-group">
                        <label>Book Name :</label> {issue.book?.bookName || '-'}
                      </div>
                      <div className="form-group">
                        <label>ISBN :</label> {issue.book?.isbnNumber || '-'}
                      </div>
                      <div className="form-group">
                        <label>Book Issued Date :</label> {formatDate(issue.issuesDate)}
                      </div>
                      <div className="form-group">
                        <label>Book Returned Date :</label>{' '}
                        {issue.returnDate ? formatDate(issue.returnDate) : 'Not Return Yet'}
                      </div>
                    </div>
                    <div className="col-md-12">
                      <div className="form-group">
                        <label>Fine (in USD) :</label>
                        {issue.fine === null || issue.fine === undefined ? (
                          <input
                            className="form-control"
                            type="number"
                            min="0"
                            value={fine}
                            onChange={(e) => setFine(e.target.value)}
                            required
                          />
                        ) : (
                          <span> {issue.fine}</span>
                        )}
                      </div>
                    </div>
                  </div>

                  {issue.returnStatus === 0 && (
                    <button type="submit" className="btn btn-info">
                      Return Book
                    </button>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
