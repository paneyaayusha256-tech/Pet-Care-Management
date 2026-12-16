const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_DOMAIN = '@pawcare.com';

function validatePawCareEmail(email) {
  const trimmed = email.trim().toLowerCase();
  if (!trimmed) {
    return 'Email address is required.';
  }
  if (!EMAIL_REGEX.test(trimmed)) {
    return 'Please enter a valid email address.';
  }
  if (!trimmed.endsWith(ALLOWED_DOMAIN)) {
    return 'Only @pawcare.com email addresses are allowed.';
  }
  return '';
}

export function validateLoginForm({ email, password }) {
  const errors = {};

  const emailError = validatePawCareEmail(email);
  if (emailError) {
    errors.email = emailError;
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateRegisterForm({
  name,
  email,
  password,
  confirmPassword,
  agreedToTerms,
}) {
  const errors = {};

  if (!name.trim() || name.trim().length < 2) {
    errors.name = 'Full name must be at least 2 characters.';
  }

  const emailError = validatePawCareEmail(email);
  if (emailError) {
    errors.email = emailError;
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (confirmPassword !== password) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  if (!agreedToTerms) {
    errors.agreedToTerms = 'You must accept the Terms and Conditions.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}
