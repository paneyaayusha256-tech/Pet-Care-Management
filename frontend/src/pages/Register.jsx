import { useState } from 'react';
import { Link } from 'react-router-dom';
import Layout from '../components/layout/Layout.jsx';
import AuthCard from '../components/auth/AuthCard.jsx';
import Input from '../components/ui/Input.jsx';
import Button from '../components/ui/Button.jsx';
import { validateRegisterForm } from '../utils/validators.js';

export default function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreedToTerms: false,
  });
  const [errors, setErrors] = useState({});
  const [submittedMessage, setSubmittedMessage] = useState('');

  const handleChange = (e) => {
    const { name, type, value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    setSubmittedMessage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateRegisterForm(formData);
    setErrors(validationErrors);

    if (isValid) {
      setSubmittedMessage(
        'Registration form validated! API integration will be connected in the next sprint.'
      );
    }
  };

  return (
    <Layout>
      <AuthCard
        title="Create your account"
        subtitle="Start organizing your pet's health and daily routines"
      >
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            id="name"
            name="name"
            type="text"
            label="Full Name"
            placeholder="Ayusha Paneya"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
          />

          <Input
            id="email"
            name="email"
            type="email"
            label="Email Address"
            placeholder="you@example.com"
            value={formData.email}
            onChange={handleChange}
            error={errors.email}
          />

          <Input
            id="password"
            name="password"
            type="password"
            label="Password"
            placeholder="At least 6 characters"
            value={formData.password}
            onChange={handleChange}
            error={errors.password}
          />

          <Input
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            label="Confirm Password"
            placeholder="Re-enter your password"
            value={formData.confirmPassword}
            onChange={handleChange}
            error={errors.confirmPassword}
          />

          <div className="space-y-1">
            <label className="flex items-start gap-2.5 text-sm text-stone-600 cursor-pointer">
              <input
                type="checkbox"
                name="agreedToTerms"
                checked={formData.agreedToTerms}
                onChange={handleChange}
                className="mt-0.5 h-4 w-4 rounded border-stone-300 text-teal-600 focus:ring-teal-500"
              />
              <span>
                I agree to the{' '}
                <Link
                  to="/terms"
                  className="font-semibold text-teal-700 hover:underline"
                >
                  Terms and Conditions
                </Link>
                .
              </span>
            </label>
            {errors.agreedToTerms && (
              <p className="text-xs font-medium text-red-600">
                {errors.agreedToTerms}
              </p>
            )}
          </div>

          {submittedMessage && (
            <div className="rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-xs font-medium text-teal-800">
              {submittedMessage}
            </div>
          )}

          <Button type="submit" className="w-full" size="md">
            Create Account
          </Button>
        </form>

        <p className="mt-6 text-center text-sm text-stone-600">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-teal-700 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </AuthCard>
    </Layout>
  );
}
