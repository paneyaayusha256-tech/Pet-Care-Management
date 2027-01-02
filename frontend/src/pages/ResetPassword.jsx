import { useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import AuthCard from '../components/auth/AuthCard.jsx';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import Alert from '../components/ui/Alert.jsx';
import { validateResetPasswordForm } from '../utils/validators.js';
import { resetPasswordApi } from '../api/auth.js';
import { useToast } from '../hooks/useToast.js';

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token') || '';
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!token) {
      setServerError('Reset token is missing from the URL.');
      return;
    }

    const { isValid, errors: validationErrors } =
      validateResetPasswordForm(formData);
    setErrors(validationErrors);
    if (!isValid) return;

    setSubmitting(true);
    setServerError('');

    try {
      await resetPasswordApi({ token, password: formData.password });
      showToast('Password reset successfully! Please sign in.', 'success');
      navigate('/login');
    } catch (error) {
      const msg = error.message || 'Reset token is invalid or expired.';
      setServerError(msg);
      showToast(msg, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout variant="public">
      <AuthCard
        activeTab="login"
        eyebrow="Account Recovery"
        title="Choose a new password"
        subtitle="Enter a strong new password for your PawTrack account."
      >
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            id="new-password"
            name="password"
            type="password"
            label="New Password"
            placeholder="At least 6 characters"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
          />

          <Input
            id="confirm-new-password"
            name="confirmPassword"
            type="password"
            label="Confirm New Password"
            placeholder="Re-enter your new password"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />

          {serverError && <Alert variant="error">{serverError}</Alert>}

          <Button type="submit" disabled={submitting} className="w-full" size="md">
            {submitting ? 'Updating password...' : 'Update Password'}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-[#777F79]">
          Need a new link?{' '}
          <Link
            to="/forgot-password"
            className="font-semibold text-[#244D3C] hover:underline"
          >
            Request again
          </Link>
        </p>
      </AuthCard>
    </Layout>
  );
}
