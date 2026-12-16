import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import AuthCard from '../components/auth/AuthCard.jsx';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import Alert from '../components/ui/Alert.jsx';
import { validateRegisterForm } from '../utils/validators.js';
import { useAuth } from '../hooks/useAuth.js';

export default function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreedToTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateRegisterForm(formData);
    setErrors(validationErrors);
    if (!isValid) return;

    setSubmitting(true);
    setServerError('');

    try {
      await register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      });
      navigate('/login', { state: { registered: true } });
    } catch (error) {
      setServerError(error.message || 'Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout variant="public">
      <AuthCard
        activeTab="register"
        title="Create your PawTrack account"
        subtitle="Set up your portal to manage pet profiles, schedules, and health records."
      >
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            id="name"
            name="name"
            type="text"
            label="Full Name"
            placeholder="Aayusha Pandey"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
          />

          <Input
            id="email"
            name="email"
            type="email"
            label="Email Address"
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
            placeholder="At least 6 characters"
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

          <Input
            id="confirmPassword"
            name="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            label="Confirm Password"
            placeholder="Re-enter your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />

          <div className="space-y-1">
            <label className="flex items-start gap-2.5 text-xs text-[#777F79] cursor-pointer">
              <input
                type="checkbox"
                name="agreedToTerms"
                checked={formData.agreedToTerms}
                onChange={handleChange}
                className="mt-0.5 h-4 w-4 rounded border-[#E4E4DC] text-[#244D3C] focus:ring-[#244D3C]"
              />
              <span>
                I agree to the{' '}
                <Link
                  to="/terms"
                  className="font-semibold text-[#244D3C] hover:underline"
                >
                  Terms of Care &amp; Conditions
                </Link>
                .
              </span>
            </label>
            {errors.agreedToTerms && (
              <p className="text-xs text-[#B42318]">{errors.agreedToTerms}</p>
            )}
          </div>

          {serverError && <Alert variant="error">{serverError}</Alert>}

          <Button type="submit" disabled={submitting} className="w-full" size="md">
            {submitting ? 'Creating Account...' : 'Create Account'}
          </Button>
        </form>

        <p className="mt-6 text-center text-xs text-[#777F79]">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-[#244D3C] hover:underline"
          >
            Sign In
          </Link>
        </p>
      </AuthCard>
    </Layout>
  );
}
