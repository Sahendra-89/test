/**
 * SearchBar.jsx
 * A controlled input component for filtering users by name.
 * Calls the `onSearch` callback on every keystroke.
 */

import { FiSearch, FiX } from "react-icons/fi";
import styles from "./SearchBar.module.css";

const SearchBar = ({ value, onChange }) => {
  return (
    <div className={styles.searchWrapper}>
      {/* Search icon on the left */}
      <FiSearch className={styles.searchIcon} size={18} />

      <input
        id="user-search"
        type="text"
        className={styles.searchInput}
        placeholder="Search users by name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search users by name"
      />

      {/* Clear button shown only when there is input */}
      {value && (
        <button
          className={styles.clearBtn}
          onClick={() => onChange("")}
          aria-label="Clear search"
          type="button"
        >
          <FiX size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
