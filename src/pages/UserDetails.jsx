/**
 * UserDetails.jsx
 * Displays the complete profile of a single user.
 * Fetched from /users/:id using the ID from React Router's URL params.
 *
 * Shows:
 *  - Name, Username, Email, Phone, Website
 *  - Company (name, catchPhrase, bs)
 *  - Address (street, suite, city, zipcode)
 */

import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiGlobe,
  FiBriefcase,
  FiMapPin,
  FiArrowLeft,
  FiTag,
} from "react-icons/fi";
import { fetchUserById } from "../services/api";
import Loader from "../components/Loader";
import styles from "./UserDetails.module.css";

/**
 * Reusable info row: label + value with an icon.
 */
const InfoRow = ({ icon, label, value }) => (
  <div className={styles.infoRow}>
    <div className={styles.infoIcon}>{icon}</div>
    <div className={styles.infoContent}>
      <span className={styles.infoLabel}>{label}</span>
      <span className={styles.infoValue}>{value || "—"}</span>
    </div>
  </div>
);

/**
 * Generate consistent avatar gradient from user ID.
 */
const GRADIENTS = [
  "linear-gradient(135deg, #1a1a1a, #3a3a3a)",
  "linear-gradient(135deg, #2a2a2a, #555555)",
  "linear-gradient(135deg, #111111, #444444)",
  "linear-gradient(135deg, #333333, #666666)",
  "linear-gradient(135deg, #1e1e1e, #4a4a4a)",
  "linear-gradient(135deg, #222222, #4f4f4f)",
  "linear-gradient(135deg, #0a0a0a, #3d3d3d)",
];
const getGradient = (id) => GRADIENTS[id % GRADIENTS.length];
const getInitials = (name = "") => {
  const parts = name.trim().split(" ");
  if (parts.length === 1) return parts[0][0]?.toUpperCase() || "?";
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

const UserDetails = () => {
  const { id } = useParams(); // Extract :id from the URL
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch user data when the component mounts or ID changes
  useEffect(() => {
    const loadUser = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetchUserById(id);
        setUser(response.data);
      } catch (err) {
        setError(
          err.response?.status === 404
            ? "User not found. They may have been deleted."
            : "Failed to load user details. Please check your connection."
        );
      } finally {
        setLoading(false);
      }
    };

    loadUser();
  }, [id]);

  return (
    <div className={styles.page}>
      {/* ── Back Navigation ── */}
      <div className={styles.topBar}>
        <div className={styles.topBarInner}>
          <button
            className={styles.backBtn}
            onClick={() => navigate(-1)}
            aria-label="Go back"
          >
            <FiArrowLeft size={18} />
            <span>Back to Users</span>
          </button>
          {/* Breadcrumb */}
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link to="/" className={styles.breadcrumbLink}>Users</Link>
            <span className={styles.breadcrumbSep}>/</span>
            <span className={styles.breadcrumbCurrent}>
              {user?.name || `User #${id}`}
            </span>
          </nav>
        </div>
      </div>

      {/* ── Main Content ── */}
      <main className={styles.main}>
        {loading && <Loader text="Loading user details..." />}

        {!loading && error && (
          <div className={styles.errorState}>
            <h2 className={styles.errorTitle}>Oops!</h2>
            <p className={styles.errorMessage}>{error}</p>
            <Link to="/" className={styles.homeLink}>
              Return to User List
            </Link>
          </div>
        )}

        {!loading && user && (
          <div className={styles.profileLayout}>
            {/* ── Profile Card (left) ── */}
            <div className={styles.profileCard}>
              {/* Avatar */}
              <div
                className={styles.avatar}
                style={{ background: getGradient(user.id) }}
              >
                <span className={styles.initials}>{getInitials(user.name)}</span>
              </div>

              <h1 className={styles.userName}>{user.name}</h1>
              <p className={styles.userUsername}>@{user.username}</p>

              {/* Quick Stats */}
              <div className={styles.quickStats}>
                <div className={styles.statItem}>
                  <FiBriefcase size={14} className={styles.statIcon} />
                  <span>{user.company?.name || "—"}</span>
                </div>
                <div className={styles.statItem}>
                  <FiMapPin size={14} className={styles.statIcon} />
                  <span>{user.address?.city || "—"}</span>
                </div>
              </div>

              {/* User ID Badge */}
              <div className={styles.idBadge}>
                <FiTag size={12} />
                <span>User ID: {user.id}</span>
              </div>
            </div>

            {/* ── Detail Sections (right) ── */}
            <div className={styles.detailSections}>
              {/* Contact Info */}
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>
                  <FiUser size={18} />
                  Contact Information
                </h2>
                <div className={styles.sectionBody}>
                  <InfoRow
                    icon={<FiUser size={16} />}
                    label="Full Name"
                    value={user.name}
                  />
                  <InfoRow
                    icon={<FiTag size={16} />}
                    label="Username"
                    value={`@${user.username}`}
                  />
                  <InfoRow
                    icon={<FiMail size={16} />}
                    label="Email Address"
                    value={
                      <a href={`mailto:${user.email}`} className={styles.link}>
                        {user.email}
                      </a>
                    }
                  />
                  <InfoRow
                    icon={<FiPhone size={16} />}
                    label="Phone Number"
                    value={user.phone}
                  />
                  <InfoRow
                    icon={<FiGlobe size={16} />}
                    label="Website"
                    value={
                      user.website ? (
                        <a
                          href={`https://${user.website}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={styles.link}
                        >
                          {user.website}
                        </a>
                      ) : (
                        "—"
                      )
                    }
                  />
                </div>
              </section>

              {/* Company Info */}
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>
                  <FiBriefcase size={18} />
                  Company
                </h2>
                <div className={styles.sectionBody}>
                  <InfoRow
                    icon={<FiBriefcase size={16} />}
                    label="Company Name"
                    value={user.company?.name}
                  />
                  <InfoRow
                    icon={<FiTag size={16} />}
                    label="Catch Phrase"
                    value={user.company?.catchPhrase}
                  />
                  <InfoRow
                    icon={<FiTag size={16} />}
                    label="Business"
                    value={user.company?.bs}
                  />
                </div>
              </section>

              {/* Address */}
              <section className={styles.section}>
                <h2 className={styles.sectionTitle}>
                  <FiMapPin size={18} />
                  Address
                </h2>
                <div className={styles.sectionBody}>
                  <InfoRow
                    icon={<FiMapPin size={16} />}
                    label="Street"
                    value={user.address?.street}
                  />
                  <InfoRow
                    icon={<FiMapPin size={16} />}
                    label="Suite"
                    value={user.address?.suite}
                  />
                  <InfoRow
                    icon={<FiMapPin size={16} />}
                    label="City"
                    value={user.address?.city}
                  />
                  <InfoRow
                    icon={<FiMapPin size={16} />}
                    label="Zip Code"
                    value={user.address?.zipcode}
                  />
                </div>
              </section>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default UserDetails;
