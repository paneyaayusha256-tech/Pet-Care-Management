import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import AuthCard from '../components/auth/AuthCard.jsx';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import Alert from '../components/ui/Alert.jsx';
import { validateLoginForm } from '../utils/validators.js';
import { useAuth } from '../hooks/useAuth.js';

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');
  const [infoMessage, setInfoMessage] = useState(
    location.state?.registered
      ? 'Account created successfully. Please sign in to continue.'
      : ''
  );
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setServerError('');
    setInfoMessage('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateLoginForm(formData);
    setErrors(validationErrors);
    if (!isValid) return;

    setSubmitting(true);
    setServerError('');
    setInfoMessage('');

    try {
      await login({
        email: formData.email.trim(),
        password: formData.password,
      });
      navigate('/dashboard');
    } catch (error) {
      setServerError(error.message || 'Invalid email or password.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout variant="public">
      <AuthCard
        activeTab="login"
        title="Welcome back to PawTrack"
        subtitle="Sign in to access your pets' care profiles and medical records."
      >
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            id="email"
            name="email"
            type="email"
            label="Email Address"
            rightLabel={
              <span className="text-[11px] text-[#777F79]">
                Owner or Admin
              </span>
            }
            placeholder="aayusha@example.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />

          <Input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            label="Password"
            rightLabel={
              <button
                type="button"
                onClick={() =>
                  setInfoMessage(
                    'Password reset will be available in an upcoming update.'
                  )
                }
                className="text-[11px] font-medium text-[#244D3C] hover:underline cursor-pointer"
              >
                Forgot Password?
              </button>
            }
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="text-xs font-medium text-[#777F79] hover:text-[#252C29] cursor-pointer"
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            }
          />

          {infoMessage && <Alert variant="success">{infoMessage}</Alert>}
          {serverError && <Alert variant="error">{serverError}</Alert>}

          <Button type="submit" disabled={submitting} className="w-full" size="md">
            {submitting ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-[#777F79]">
          New to PawTrack?{' '}
          <Link
            to="/register"
            className="font-semibold text-[#244D3C] hover:underline"
          >
            Create an account
          </Link>
        </p>
      </AuthCard>
    </Layout>
  );
}
