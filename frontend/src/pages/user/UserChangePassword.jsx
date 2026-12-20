import React from 'react';
import ChangePasswordForm from '../../components/ChangePasswordForm';

export default function UserChangePassword() {
  return <ChangePasswordForm title="User Change Password" endpoint="/auth/change-password" />;
}
