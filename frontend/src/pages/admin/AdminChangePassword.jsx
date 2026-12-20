import React from 'react';
import ChangePasswordForm from '../../components/ChangePasswordForm';

export default function AdminChangePassword() {
  return (
    <ChangePasswordForm
      title="Admin Change Username & Password"
      endpoint="/admin/change-password"
      allowUsernameChange
    />
  );
}
