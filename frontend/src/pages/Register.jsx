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
  const [profileImage, setProfileImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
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

  const handleImageChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setProfileImage(file);
    setPreviewUrl(URL.createObjectURL(file));
    if (errors.profileImage) {
      setErrors((prev) => ({ ...prev, profileImage: '' }));
    }
    setServerError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { isValid, errors: validationErrors } = validateRegisterForm(formData);
    if (!profileImage) {
      validationErrors.profileImage =
        'Profile picture is required for Pet Owner accounts.';
    }

    setErrors(validationErrors);
    if (!isValid || !profileImage) return;

    setSubmitting(true);
    setServerError('');

    try {
      const payload = new FormData();
      payload.append('name', formData.name.trim());
      payload.append('email', formData.email.trim());
      payload.append('password', formData.password);
      payload.append('profile_picture', profileImage);

      await register(payload);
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
          {/* Mandatory Profile Picture */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label
                htmlFor="profileImage"
                className="block text-xs font-medium text-[#252C29]"
              >
                Profile Picture *
              </label>
              <span className="text-[11px] text-[#777F79]">
                Required for Pet Owners
              </span>
            </div>
            <div className="flex items-center gap-4 rounded-lg border border-[#E4E4DC] bg-[#F8F8F4]/60 p-3">
              {previewUrl ? (
                <img
                  src={previewUrl}
                  alt="Profile preview"
                  className="h-12 w-12 shrink-0 rounded-full object-cover border border-[#E4E4DC]"
                />
              ) : (
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#EDE6D9] text-xs font-semibold text-[#244D3C]">
                  Photo
                </div>
              )}
              <div className="min-w-0 flex-1">
                <input
                  id="profileImage"
                  name="profileImage"
                  type="file"
                  accept="image/png,image/jpeg,image/webp,image/gif"
                  onChange={handleImageChange}
                  className="block w-full text-xs text-[#777F79] file:mr-3 file:rounded-md file:border file:border-[#E4E4DC] file:bg-white file:px-3 file:py-1.5 file:text-xs file:font-medium file:text-[#252C29] hover:file:bg-[#EDE6D9]/40 cursor-pointer"
                />
                <p className="mt-1 text-[11px] text-[#777F79]">
                  JPG, PNG, or WEBP up to 5MB.
                </p>
              </div>
            </div>
            {errors.profileImage && (
              <p className="text-xs text-[#B42318]">{errors.profileImage}</p>
            )}
          </div>

          <Input
            id="name"
            name="name"
            type="text"
            label="Full Name"
            placeholder="Maya Sharma"
            value={formData.name}
            onChange={handleChange}
            error={errors.name}
          />

          <Input
            id="email"
            name="email"
            type="email"
            label="Email Address"
            placeholder="name@pawcare.com"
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
