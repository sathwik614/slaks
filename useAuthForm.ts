const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface AuthFormErrors {
  name?: string;
  email?: string;
  password?: string;
}

interface ValidateOptions {
  name?: string;
  email: string;
  password: string;
  requireName?: boolean;
}

/** Validates auth form fields and returns a map of field-level error messages. */
export function validateAuthForm({
  name,
  email,
  password,
  requireName = false,
}: ValidateOptions): AuthFormErrors {
  const errors: AuthFormErrors = {};

  if (requireName && !name?.trim()) {
    errors.name = 'Please enter your name.';
  }

  if (!email.trim()) {
    errors.email = 'Please enter your email.';
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Please enter your password.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}
