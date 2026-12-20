import React, { useEffect, useState } from 'react';
import api, { getBookImageUrl } from '../../services/api';

export default function ListedBooks() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    api.get('/books').then((res) => setBooks(res.data)).catch(() => {});
  }, []);

  return (
    <div className="content-wrapper">
      <div className="container">
        <div className="row pad-botm">
          <div className="col-md-12">
            <h4 className="header-line">Listed Books</h4>
          </div>
        </div>
        <div className="row">
          <div className="col-md-12">
            <div className="panel panel-default">
              <div className="panel-heading">Books Catalog</div>
              <div className="panel-body">
                <div className="row">
                  {books.map((book) => (
                    <div key={book._id} className="col-md-4 book-card-wrap">
                      <table className="table table-bordered">
                        <tbody>
                          <tr>
                            <td rowSpan={2} style={{ width: '130px' }}>
                              <img
                                src={getBookImageUrl(book.bookImage)}
                                width="120"
                                alt={book.bookName}
                              />
                            </td>
                            <th>Book Name</th>
                            <td>{book.bookName}</td>
                          </tr>
                          <tr>
                            <th>Author</th>
                            <td>{book.author?.authorName || '-'}</td>
                          </tr>
                          <tr>
                            <th>ISBN Number</th>
                            <td colSpan={2}>{book.isbnNumber}</td>
                          </tr>
                          <tr>
                            <th>Book Quantity</th>
                            <td colSpan={2}>{book.bookQty}</td>
                          </tr>
                          <tr>
                            <th>Available Book Quantity</th>
                            <td colSpan={2}>{book.availableQty}</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
