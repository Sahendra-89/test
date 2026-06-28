/**
 * ConfirmDialog.jsx
 * A modal dialog that asks the user to confirm a destructive action (e.g., delete).
 * Accepts `isOpen`, `onConfirm`, `onCancel`, and `message` props.
 */

import { useEffect } from "react";
import { FiAlertTriangle } from "react-icons/fi";
import styles from "./ConfirmDialog.module.css";

const ConfirmDialog = ({ isOpen, onConfirm, onCancel, message, userName }) => {
  // Close dialog on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) onCancel();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onCancel]);

  // Don't render anything if dialog is closed
  if (!isOpen) return null;

  return (
    /* Backdrop overlay — click to cancel */
    <div
      className={styles.backdrop}
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-dialog-title"
    >
      {/* Stop click propagation so the dialog itself doesn't close on click */}
      <div className={styles.dialog} onClick={(e) => e.stopPropagation()}>
        {/* Warning Icon */}
        <div className={styles.iconWrapper}>
          <FiAlertTriangle size={32} />
        </div>

        {/* Dialog Content */}
        <h2 id="confirm-dialog-title" className={styles.title}>
          Confirm Deletion
        </h2>
        <p className={styles.message}>
          {message || (
            <>
              Are you sure you want to delete{" "}
              <strong>{userName || "this user"}</strong>? This action cannot be
              undone.
            </>
          )}
        </p>

        {/* Action Buttons */}
        <div className={styles.actions}>
          <button
            id="confirm-cancel-btn"
            className={styles.cancelBtn}
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            id="confirm-delete-btn"
            className={styles.confirmBtn}
            onClick={onConfirm}
          >
            Yes, Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
