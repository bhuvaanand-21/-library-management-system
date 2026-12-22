import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { wakeBackend } from './services/api';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

import HomeLogin from './pages/HomeLogin';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import AdminLogin from './pages/AdminLogin';

import UserDashboard from './pages/user/UserDashboard';
import ListedBooks from './pages/user/ListedBooks';
import IssuedBooks from './pages/user/IssuedBooks';
import MyProfile from './pages/user/MyProfile';
import UserChangePassword from './pages/user/UserChangePassword';

import AdminDashboard from './pages/admin/AdminDashboard';
import CategoryForm from './pages/admin/CategoryForm';
import ManageCategories from './pages/admin/ManageCategories';
import AuthorForm from './pages/admin/AuthorForm';
import ManageAuthors from './pages/admin/ManageAuthors';
import AddBook from './pages/admin/AddBook';
import ManageBooks from './pages/admin/ManageBooks';
import EditBook from './pages/admin/EditBook';
import ChangeBookImage from './pages/admin/ChangeBookImage';
import IssueBook from './pages/admin/IssueBook';
import ManageIssuedBooks from './pages/admin/ManageIssuedBooks';
import UpdateIssuedBook from './pages/admin/UpdateIssuedBook';
import RegStudents from './pages/admin/RegStudents';
import StudentHistory from './pages/admin/StudentHistory';
import AdminChangePassword from './pages/admin/AdminChangePassword';

export default function App() {
  useEffect(() => {
    wakeBackend().catch(() => {});
  }, []);

  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomeLogin />} />
          <Route path="/login" element={<HomeLogin />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/admin-login" element={<AdminLogin />} />

          {/* Student / User Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute role="student">
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/listed-books"
            element={
              <ProtectedRoute role="student">
                <ListedBooks />
              </ProtectedRoute>
            }
          />
          <Route
            path="/issued-books"
            element={
              <ProtectedRoute role="student">
                <IssuedBooks />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-profile"
            element={
              <ProtectedRoute role="student">
                <MyProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/change-password"
            element={
              <ProtectedRoute role="student">
                <UserChangePassword />
              </ProtectedRoute>
            }
          />

          {/* Admin Routes */}
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/add-category"
            element={
              <ProtectedRoute role="admin">
                <CategoryForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/edit-category/:id"
            element={
              <ProtectedRoute role="admin">
                <CategoryForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/manage-categories"
            element={
              <ProtectedRoute role="admin">
                <ManageCategories />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/add-author"
            element={
              <ProtectedRoute role="admin">
                <AuthorForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/edit-author/:id"
            element={
              <ProtectedRoute role="admin">
                <AuthorForm />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/manage-authors"
            element={
              <ProtectedRoute role="admin">
                <ManageAuthors />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/add-book"
            element={
              <ProtectedRoute role="admin">
                <AddBook />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/manage-books"
            element={
              <ProtectedRoute role="admin">
                <ManageBooks />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/edit-book/:id"
            element={
              <ProtectedRoute role="admin">
                <EditBook />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/change-bookimg/:id"
            element={
              <ProtectedRoute role="admin">
                <ChangeBookImage />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/issue-book"
            element={
              <ProtectedRoute role="admin">
                <IssueBook />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/manage-issued-books"
            element={
              <ProtectedRoute role="admin">
                <ManageIssuedBooks />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/update-issue-book/:id"
            element={
              <ProtectedRoute role="admin">
                <UpdateIssuedBook />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/reg-students"
            element={
              <ProtectedRoute role="admin">
                <RegStudents />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/student-history/:studentId"
            element={
              <ProtectedRoute role="admin">
                <StudentHistory />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin/change-password"
            element={
              <ProtectedRoute role="admin">
                <AdminChangePassword />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </AuthProvider>
  );
}
