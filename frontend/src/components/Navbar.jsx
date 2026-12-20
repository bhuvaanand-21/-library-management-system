import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const handleLogout = () => {
    const wasAdmin = user?.role === 'admin';
    logout();
    navigate(wasAdmin ? '/admin-login' : '/');
  };

  const toggleDropdown = (name, e) => {
    e.preventDefault();
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  const navClass = ({ isActive }) => (isActive ? 'menu-top-active' : '');

  return (
    <>
      <div className="navbar navbar-inverse set-radius-zero">
        <div className="container">
          <div className="navbar-header">
            <button
              type="button"
              className="navbar-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              <span className="icon-bar"></span>
              <span className="icon-bar"></span>
              <span className="icon-bar"></span>
            </button>
            <Link className="navbar-brand" to={user?.role === 'admin' ? '/admin/dashboard' : user ? '/dashboard' : '/'}>
              <img src="/assets/img/logo.png" alt="Online Library Management System" />
            </Link>
          </div>
          {user && (
            <div className="right-div">
              <button type="button" onClick={handleLogout} className="btn btn-danger pull-right">
                LOG ME OUT
              </button>
            </div>
          )}
        </div>
      </div>

      <section className="menu-section">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className={`navbar-collapse ${mobileOpen ? 'in' : 'collapse'}`}>
                {user?.role === 'admin' ? (
                  <ul id="menu-top" className="nav navbar-nav navbar-right">
                    <li>
                      <NavLink to="/admin/dashboard" className={navClass} onClick={() => setMobileOpen(false)}>
                        DASHBOARD
                      </NavLink>
                    </li>
                    <li className={`dropdown ${openDropdown === 'cat' ? 'open' : ''}`}>
                      <a href="#cat" className="dropdown-toggle" onClick={(e) => toggleDropdown('cat', e)}>
                        Categories <i className="fa fa-angle-down"></i>
                      </a>
                      <ul className="dropdown-menu">
                        <li>
                          <Link to="/admin/add-category" onClick={() => setOpenDropdown(null)}>
                            Add Category
                          </Link>
                        </li>
                        <li>
                          <Link to="/admin/manage-categories" onClick={() => setOpenDropdown(null)}>
                            Manage Categories
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className={`dropdown ${openDropdown === 'author' ? 'open' : ''}`}>
                      <a href="#author" className="dropdown-toggle" onClick={(e) => toggleDropdown('author', e)}>
                        Authors <i className="fa fa-angle-down"></i>
                      </a>
                      <ul className="dropdown-menu">
                        <li>
                          <Link to="/admin/add-author" onClick={() => setOpenDropdown(null)}>
                            Add Author
                          </Link>
                        </li>
                        <li>
                          <Link to="/admin/manage-authors" onClick={() => setOpenDropdown(null)}>
                            Manage Authors
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className={`dropdown ${openDropdown === 'books' ? 'open' : ''}`}>
                      <a href="#books" className="dropdown-toggle" onClick={(e) => toggleDropdown('books', e)}>
                        Books <i className="fa fa-angle-down"></i>
                      </a>
                      <ul className="dropdown-menu">
                        <li>
                          <Link to="/admin/add-book" onClick={() => setOpenDropdown(null)}>
                            Add Book
                          </Link>
                        </li>
                        <li>
                          <Link to="/admin/manage-books" onClick={() => setOpenDropdown(null)}>
                            Manage Books
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li className={`dropdown ${openDropdown === 'issue' ? 'open' : ''}`}>
                      <a href="#issue" className="dropdown-toggle" onClick={(e) => toggleDropdown('issue', e)}>
                        Issue Books <i className="fa fa-angle-down"></i>
                      </a>
                      <ul className="dropdown-menu">
                        <li>
                          <Link to="/admin/issue-book" onClick={() => setOpenDropdown(null)}>
                            Issue New Book
                          </Link>
                        </li>
                        <li>
                          <Link to="/admin/manage-issued-books" onClick={() => setOpenDropdown(null)}>
                            Manage Issued Books
                          </Link>
                        </li>
                      </ul>
                    </li>
                    <li>
                      <NavLink to="/admin/reg-students" className={navClass}>
                        Reg Students
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/admin/change-password" className={navClass}>
                        Change Password
                      </NavLink>
                    </li>
                  </ul>
                ) : user?.role === 'student' ? (
                  <ul id="menu-top" className="nav navbar-nav navbar-right">
                    <li>
                      <NavLink to="/dashboard" className={navClass}>
                        DASHBOARD
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/issued-books" className={navClass}>
                        Issued Books
                      </NavLink>
                    </li>
                    <li className={`dropdown ${openDropdown === 'account' ? 'open' : ''}`}>
                      <a href="#account" className="dropdown-toggle" onClick={(e) => toggleDropdown('account', e)}>
                        Account <i className="fa fa-angle-down"></i>
                      </a>
                      <ul className="dropdown-menu">
                        <li>
                          <Link to="/my-profile" onClick={() => setOpenDropdown(null)}>
                            My Profile
                          </Link>
                        </li>
                        <li>
                          <Link to="/change-password" onClick={() => setOpenDropdown(null)}>
                            Change Password
                          </Link>
                        </li>
                      </ul>
                    </li>
                  </ul>
                ) : (
                  <ul id="menu-top" className="nav navbar-nav navbar-right">
                    <li>
                      <NavLink to="/" end className={navClass}>
                        Home
                      </NavLink>
                    </li>
                    <li>
                      <a href="/#ulogin">User Login</a>
                    </li>
                    <li>
                      <NavLink to="/signup" className={navClass}>
                        User Signup
                      </NavLink>
                    </li>
                    <li>
                      <NavLink to="/admin-login" className={navClass}>
                        Admin Login
                      </NavLink>
                    </li>
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
