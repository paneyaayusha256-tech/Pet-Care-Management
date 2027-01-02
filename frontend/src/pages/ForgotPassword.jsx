import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import AuthCard from '../components/auth/AuthCard.jsx';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import Alert from '../components/ui/Alert.jsx';
import { validateForgotPasswordForm } from '../utils/validators.js';
import { forgotPasswordApi } from '../api/auth.js';
import { useToast } from '../hooks/useToast.js';

export default function ForgotPassword() {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateForgotPasswordForm({
      email,
    });
    setErrors(validationErrors);
    if (!isValid) return;

    setSubmitting(true);
    setServerError('');
    setSuccessMsg('');

    try {
      const res = await forgotPasswordApi(email.trim());
      const msg =
        res.message ||
        'If an account with that email exists, a reset link has been sent.';
      setSuccessMsg(msg);
      showToast('Password reset request sent.', 'success');
    } catch (error) {
      const msg = error.message || 'Unable to process reset request.';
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
        title="Reset your PawTrack password"
        subtitle="Enter your registered email address and we will send you a password reset link."
      >
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            id="forgot-email"
            name="email"
            type="email"
            label="Email Address"
            placeholder="you@gmail.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErrors({});
              setServerError('');
            }}
            error={errors.email}
          />

          {successMsg && <Alert variant="success">{successMsg}</Alert>}
          {serverError && <Alert variant="error">{serverError}</Alert>}

          <Button type="submit" disabled={submitting} className="w-full" size="md">
            {submitting ? 'Sending link...' : 'Send Reset Link'}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-[#777F79]">
          Remembered your password?{' '}
          <Link
            to="/login"
            className="font-semibold text-[#244D3C] hover:underline"
          >
            Back to Sign In
          </Link>
        </p>
      </AuthCard>
    </Layout>
  );
}
