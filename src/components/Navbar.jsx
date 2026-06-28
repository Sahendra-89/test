/**
 * Navbar.jsx
 * Top navigation bar with brand logo, nav links, and a "Add User" button.
 * Responsive hamburger menu for mobile screens.
 */

import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { FiUsers, FiMenu, FiX, FiUserPlus } from "react-icons/fi";
import styles from "./Navbar.module.css";

const Navbar = ({ onAddUser }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever a link is clicked
  const handleNavClick = () => setMenuOpen(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {/* ── Brand / Logo ── */}
        <Link to="/" className={styles.brand} onClick={handleNavClick}>
          <div className={styles.brandIcon}>
            <FiUsers size={22} />
          </div>
          <span className={styles.brandName}>UserHub</span>
        </Link>

        {/* ── Desktop Nav Links ── */}
        <ul className={styles.navLinks}>
          <li>
            <Link
              to="/"
              className={`${styles.navLink} ${
                location.pathname === "/" ? styles.active : ""
              }`}
            >
              Users
            </Link>
          </li>
        </ul>

        {/* ── Actions: Add User Button ── */}
        <div className={styles.actions}>
          <button
            className={styles.addBtn}
            onClick={onAddUser}
            aria-label="Add new user"
          >
            <FiUserPlus size={18} />
            <span>Add User</span>
          </button>

          {/* ── Mobile Hamburger Toggle ── */}
          <button
            className={styles.hamburger}
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* ── Mobile Dropdown Menu ── */}
      {menuOpen && (
        <div className={styles.mobileMenu}>
          <Link to="/" className={styles.mobileLink} onClick={handleNavClick}>
            Users
          </Link>
          <button
            className={styles.mobileAddBtn}
            onClick={() => {
              setMenuOpen(false);
              onAddUser();
            }}
          >
            <FiUserPlus size={16} />
            Add User
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
