/**
 * UserForm.jsx
 * A modal form used for both creating and editing users.
 * - In "create" mode, the form is empty and submits a POST request.
 * - In "edit" mode, the form is pre-filled and submits a PUT request.
 *
 * Props:
 *  - isOpen: boolean — whether the modal is visible
 *  - onClose: function — called to close the modal
 *  - onSubmit: function(formData) — called with validated form data
 *  - initialData: object|null — pre-fill data for edit mode
 *  - isLoading: boolean — disables submit button during API call
 */

import { useState, useEffect } from "react";
import { FiX, FiUser, FiMail, FiPhone, FiSave } from "react-icons/fi";
import { validateUserForm, isFormValid } from "../utils/validators";
import styles from "./UserForm.module.css";

// Default empty form state
const EMPTY_FORM = { name: "", email: "", phone: "" };

const UserForm = ({ isOpen, onClose, onSubmit, initialData, isLoading }) => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({}); // Track which fields have been interacted with

  // When the modal opens, populate form with initialData (edit) or reset (create)
  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setFormData({
          name: initialData.name || "",
          email: initialData.email || "",
          phone: initialData.phone || "",
        });
      } else {
        setFormData(EMPTY_FORM);
      }
      setErrors({});
      setTouched({});
    }
  }, [isOpen, initialData]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  // Update field value and validate only the touched fields
  const handleChange = (e) => {
    const { name, value } = e.target;
    const updated = { ...formData, [name]: value };
    setFormData(updated);

    // Show inline error only if the field has been touched
    if (touched[name]) {
      const validationErrors = validateUserForm(updated);
      setErrors(validationErrors);
    }
  };

  // Mark field as touched on blur and validate immediately
  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const validationErrors = validateUserForm(formData);
    setErrors(validationErrors);
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // Mark all fields as touched to show all errors
    setTouched({ name: true, email: true, phone: true });
    const validationErrors = validateUserForm(formData);
    setErrors(validationErrors);

    if (!isFormValid(validationErrors)) return; // Abort if validation fails

    onSubmit(formData);
  };

  if (!isOpen) return null;

  const isEditMode = Boolean(initialData);

  return (
    <div className={styles.backdrop} onClick={onClose} role="dialog" aria-modal="true">
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        {/* ── Modal Header ── */}
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>
              {isEditMode ? "Edit User" : "Add New User"}
            </h2>
            <p className={styles.subtitle}>
              {isEditMode
                ? "Update user information below"
                : "Fill in the details to create a new user"}
            </p>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close form">
            <FiX size={20} />
          </button>
        </div>

        {/* ── Form ── */}
        <form onSubmit={handleSubmit} noValidate className={styles.form}>
          {/* Name Field */}
          <div className={`${styles.field} ${errors.name && touched.name ? styles.hasError : ""}`}>
            <label htmlFor="form-name" className={styles.label}>
              Full Name
            </label>
            <div className={styles.inputWrapper}>
              <FiUser className={styles.inputIcon} size={16} />
              <input
                id="form-name"
                type="text"
                name="name"
                className={styles.input}
                placeholder="e.g. John Doe"
                value={formData.name}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="name"
              />
            </div>
            {errors.name && touched.name && (
              <span className={styles.errorMsg}>{errors.name}</span>
            )}
          </div>

          {/* Email Field */}
          <div className={`${styles.field} ${errors.email && touched.email ? styles.hasError : ""}`}>
            <label htmlFor="form-email" className={styles.label}>
              Email Address
            </label>
            <div className={styles.inputWrapper}>
              <FiMail className={styles.inputIcon} size={16} />
              <input
                id="form-email"
                type="email"
                name="email"
                className={styles.input}
                placeholder="e.g. john@example.com"
                value={formData.email}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="email"
              />
            </div>
            {errors.email && touched.email && (
              <span className={styles.errorMsg}>{errors.email}</span>
            )}
          </div>

          {/* Phone Field */}
          <div className={`${styles.field} ${errors.phone && touched.phone ? styles.hasError : ""}`}>
            <label htmlFor="form-phone" className={styles.label}>
              Phone Number
            </label>
            <div className={styles.inputWrapper}>
              <FiPhone className={styles.inputIcon} size={16} />
              <input
                id="form-phone"
                type="tel"
                name="phone"
                className={styles.input}
                placeholder="e.g. 1-800-123-4567"
                value={formData.phone}
                onChange={handleChange}
                onBlur={handleBlur}
                autoComplete="tel"
              />
            </div>
            {errors.phone && touched.phone && (
              <span className={styles.errorMsg}>{errors.phone}</span>
            )}
          </div>

          {/* ── Submit / Cancel Buttons ── */}
          <div className={styles.formActions}>
            <button
              type="button"
              className={styles.cancelBtn}
              onClick={onClose}
              disabled={isLoading}
            >
              Cancel
            </button>
            <button
              type="submit"
              id="form-submit-btn"
              className={styles.submitBtn}
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className={styles.btnSpinner}></span>
                  Saving...
                </>
              ) : (
                <>
                  <FiSave size={16} />
                  {isEditMode ? "Save Changes" : "Create User"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserForm;
