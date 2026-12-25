const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateLogin({ email, password }) {
  const errors = {};
  if (!email.trim()) {
    errors.email = 'Email is required.';
  } else if (!EMAIL_REGEX.test(email.trim())) {
    errors.email = 'Enter a valid email address.';
  }

  if (!password) {
    errors.password = 'Password is required.';
  } else if (password.length < 6) {
    errors.password = 'Password must be at least 6 characters.';
  }

  return errors;
}

export function validateSignup({ name, email, password, confirmPassword }) {
  const errors = validateLogin({ email, password });

  if (!name.trim()) {
    errors.name = 'Full name is required.';
  } else if (name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!confirmPassword) {
    errors.confirmPassword = 'Please confirm your password.';
  } else if (password !== confirmPassword) {
    errors.confirmPassword = 'Passwords do not match.';
  }

  return errors;
}

export function validateIssueForm({ title, description, category, address }) {
  const errors = {};

  if (!title.trim()) {
    errors.title = 'Issue title is required.';
  } else if (title.trim().length < 6) {
    errors.title = 'Please provide a descriptive title (at least 6 characters).';
  } else if (title.trim().length > 120) {
    errors.title = 'Title cannot exceed 120 characters.';
  }

  if (!category) {
    errors.category = 'Select a category.';
  }

  if (!description.trim()) {
    errors.description = 'Description is required.';
  } else if (description.trim().length < 20) {
    errors.description = 'Describe the issue in at least 20 characters so authorities can act quickly.';
  } else if (description.trim().length > 2000) {
    errors.description = 'Description cannot exceed 2000 characters.';
  }

  if (!address.trim()) {
    errors.address = 'Please enter a street address or landmark.';
  }

  return errors;
}

export function validateImageFile(file) {
  if (!file) return null;
  const allowed = ['image/jpeg', 'image/png', 'image/webp'];
  if (!allowed.includes(file.type)) {
    return 'Only JPG, PNG, or WEBP images are allowed.';
  }
  const maxBytes = 5 * 1024 * 1024;
  if (file.size > maxBytes) {
    return 'Image size must be under 5 MB.';
  }
  return null;
}
