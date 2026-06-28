/**
 * UserCard.jsx
 * Displays a single user's basic info in a card format.
 * Provides "View", "Edit", and "Delete" action buttons.
 *
 * Props:
 *  - user: object — the user data to display
 *  - onEdit: function — opens edit form with this user's data
 *  - onDelete: function — triggers delete confirmation dialog
 */

import { Link } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiEdit2,
  FiTrash2,
  FiEye,
} from "react-icons/fi";
import styles from "./UserCard.module.css";

/**
 * Generate a deterministic gradient color based on user ID or name.
 * This gives each card a unique, consistent avatar color.
 */
const GRADIENTS = [
  "linear-gradient(135deg, #6366f1, #8b5cf6)",
  "linear-gradient(135deg, #ec4899, #f43f5e)",
  "linear-gradient(135deg, #06b6d4, #3b82f6)",
  "linear-gradient(135deg, #10b981, #059669)",
  "linear-gradient(135deg, #f59e0b, #ef4444)",
  "linear-gradient(135deg, #8b5cf6, #ec4899)",
  "linear-gradient(135deg, #14b8a6, #6366f1)",
];

const getGradient = (id) => GRADIENTS[id % GRADIENTS.length];

/**
 * Get the initials from a user's full name.
 * e.g. "John Doe" → "JD"
 */
const getInitials = (name = "") => {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0][0]?.toUpperCase() || "?";
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const UserCard = ({ user, onEdit, onDelete }) => {
  return (
    <div className={styles.card}>
      {/* ── Avatar with Initials ── */}
      <div className={styles.avatarSection}>
        <div
          className={styles.avatar}
          style={{ background: getGradient(user.id) }}
        >
          <span className={styles.initials}>{getInitials(user.name)}</span>
        </div>
      </div>

      {/* ── User Info ── */}
      <div className={styles.info}>
        <h3 className={styles.name}>{user.name}</h3>

        <div className={styles.detail}>
          <FiMail size={14} className={styles.detailIcon} />
          <span className={styles.detailText}>{user.email}</span>
        </div>

        <div className={styles.detail}>
          <FiPhone size={14} className={styles.detailIcon} />
          <span className={styles.detailText}>{user.phone}</span>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className={styles.divider} />

      {/* ── Action Buttons ── */}
      <div className={styles.actions}>
        {/* View Details → /users/:id */}
        <Link
          to={`/users/${user.id}`}
          className={`${styles.actionBtn} ${styles.viewBtn}`}
          id={`view-user-${user.id}`}
          title="View Details"
        >
          <FiEye size={15} />
          <span>View</span>
        </Link>

        {/* Edit User */}
        <button
          className={`${styles.actionBtn} ${styles.editBtn}`}
          onClick={() => onEdit(user)}
          id={`edit-user-${user.id}`}
          title="Edit User"
        >
          <FiEdit2 size={15} />
          <span>Edit</span>
        </button>

        {/* Delete User */}
        <button
          className={`${styles.actionBtn} ${styles.deleteBtn}`}
          onClick={() => onDelete(user)}
          id={`delete-user-${user.id}`}
          title="Delete User"
        >
          <FiTrash2 size={15} />
          <span>Delete</span>
        </button>
      </div>
    </div>
  );
};

export default UserCard;
