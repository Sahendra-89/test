/**
 * UserList.jsx
 * Renders the grid of UserCard components.
 * Shows an empty state message when no users match the search query.
 *
 * Props:
 *  - users: array — filtered list of users to display
 *  - onEdit: function — passed down to each UserCard
 *  - onDelete: function — passed down to each UserCard
 *  - searchQuery: string — displayed in the empty state message
 */

import { FiUsers } from "react-icons/fi";
import UserCard from "./UserCard";
import styles from "./UserList.module.css";

const UserList = ({ users, onEdit, onDelete, searchQuery }) => {
  // Show empty state if no users match the current filter
  if (users.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>
          <FiUsers size={40} />
        </div>
        <h3 className={styles.emptyTitle}>No Users Found</h3>
        <p className={styles.emptyMessage}>
          {searchQuery
            ? `No users match "${searchQuery}". Try a different name.`
            : "There are no users to display. Add one to get started!"}
        </p>
      </div>
    );
  }

  return (
    /* Responsive CSS grid — adapts from 1 to 4 columns based on screen width */
    <div className={styles.grid}>
      {users.map((user) => (
        <UserCard
          key={user.id}
          user={user}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default UserList;
