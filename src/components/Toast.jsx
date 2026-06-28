/**
 * Toast.jsx
 * Lightweight toast notification component for success/error/info feedback.
 * Auto-dismisses after a configurable duration.
 *
 * Props:
 *  - toasts: array — list of toast objects { id, message, type }
 *  - removeToast: function(id) — called to dismiss a toast
 */

import { useEffect } from "react";
import { FiCheckCircle, FiXCircle, FiInfo, FiX } from "react-icons/fi";
import styles from "./Toast.module.css";

// Icon map by toast type
const ICONS = {
  success: <FiCheckCircle size={18} />,
  error: <FiXCircle size={18} />,
  info: <FiInfo size={18} />,
};

/**
 * Individual Toast item — auto-removes itself after `duration` ms.
 */
const ToastItem = ({ toast, onRemove }) => {
  const { id, message, type = "info", duration = 3500 } = toast;

  useEffect(() => {
    const timer = setTimeout(() => onRemove(id), duration);
    return () => clearTimeout(timer);
  }, [id, duration, onRemove]);

  return (
    <div className={`${styles.toast} ${styles[type]}`} role="alert">
      <span className={styles.icon}>{ICONS[type]}</span>
      <span className={styles.message}>{message}</span>
      <button
        className={styles.closeBtn}
        onClick={() => onRemove(id)}
        aria-label="Dismiss notification"
      >
        <FiX size={14} />
      </button>
    </div>
  );
};

const Toast = ({ toasts, removeToast }) => {
  if (!toasts.length) return null;

  return (
    <div className={styles.container} aria-live="polite">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
      ))}
    </div>
  );
};

export default Toast;
