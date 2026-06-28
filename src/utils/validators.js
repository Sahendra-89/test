/**
 * validators.js
 * Utility functions for form validation.
 * Returns an error object with field-specific messages.
 */

/**
 * Validate the user form fields (name, email, phone).
 * @param {Object} formData - The form data to validate
 * @param {string} formData.name - User name
 * @param {string} formData.email - User email
 * @param {string} formData.phone - User phone number
 * @returns {Object} An object where keys are field names and values are error messages
 */
export const validateUserForm = ({ name, email, phone }) => {
  const errors = {};

  // Validate name: required and at least 2 characters
  if (!name || name.trim().length === 0) {
    errors.name = "Name is required.";
  } else if (name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters long.";
  }

  // Validate email: required and must match a basic email pattern
  if (!email || email.trim().length === 0) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  // Validate phone: required and must contain only digits, spaces, dashes, and parentheses
  if (!phone || phone.trim().length === 0) {
    errors.phone = "Phone number is required.";
  } else if (!/^[\d\s\-().+x]+$/.test(phone.trim())) {
    errors.phone = "Please enter a valid phone number.";
  }

  return errors;
};

/**
 * Check if a validation error object has no errors.
 * @param {Object} errors - The errors object from validateUserForm
 * @returns {boolean} True if no errors exist
 */
export const isFormValid = (errors) => Object.keys(errors).length === 0;
