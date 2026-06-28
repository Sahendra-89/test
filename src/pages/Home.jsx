/**
 * Home.jsx
 * The main dashboard page displaying all users.
 *
 * Responsibilities:
 *  - Fetches users via the useUsers custom hook
 *  - Manages search/filter state
 *  - Manages modal states (form open/close, edit target)
 *  - Manages delete confirmation dialog state
 *  - Orchestrates toast notifications for all CRUD actions
 */

import { useState, useMemo, useCallback } from "react";
import useUsers from "../hooks/useUsers";
import Navbar from "../components/Navbar";
import UserList from "../components/UserList";
import UserForm from "../components/UserForm";
import SearchBar from "../components/SearchBar";
import Loader from "../components/Loader";
import ConfirmDialog from "../components/ConfirmDialog";
import Toast from "../components/Toast";
import { FiUsers, FiWifiOff } from "react-icons/fi";
import styles from "./Home.module.css";

// ── Toast Helper ─────────────────────────────────────────────────────────────
let toastIdCounter = 0;

const Home = () => {
  // ── Data & Operations ──
  const { users, loading, error, actionLoading, addUser, editUser, removeUser } =
    useUsers();

  // ── UI State ──
  const [searchQuery, setSearchQuery] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null); // User object being edited, or null for create
  const [deleteTarget, setDeleteTarget] = useState(null); // User object pending deletion
  const [toasts, setToasts] = useState([]); // Array of { id, message, type }

  // ── Toast Management ──────────────────────────────────────────────────────
  const addToast = useCallback((message, type = "success") => {
    const id = ++toastIdCounter;
    setToasts((prev) => [...prev, { id, message, type }]);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ── Filtered Users ────────────────────────────────────────────────────────
  // useMemo ensures the filter only re-runs when users or searchQuery changes
  const filteredUsers = useMemo(() => {
    if (!searchQuery.trim()) return users;
    return users.filter((user) =>
      user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [users, searchQuery]);

  // ── Form Handlers ─────────────────────────────────────────────────────────
  const handleOpenCreate = useCallback(() => {
    setEditTarget(null); // No pre-fill data = create mode
    setFormOpen(true);
  }, []);

  const handleOpenEdit = useCallback((user) => {
    setEditTarget(user); // Pre-fill data = edit mode
    setFormOpen(true);
  }, []);

  const handleCloseForm = useCallback(() => {
    setFormOpen(false);
    setEditTarget(null);
  }, []);

  const handleFormSubmit = useCallback(
    async (formData) => {
      if (editTarget) {
        // ── Edit existing user ──
        const success = await editUser(editTarget.id, formData);
        if (success) {
          addToast(`${formData.name} has been updated successfully.`, "success");
          handleCloseForm();
        } else {
          addToast("Failed to update user. Please try again.", "error");
        }
      } else {
        // ── Create new user ──
        const success = await addUser(formData);
        if (success) {
          addToast(`${formData.name} has been added successfully!`, "success");
          handleCloseForm();
        } else {
          addToast("Failed to create user. Please try again.", "error");
        }
      }
    },
    [editTarget, editUser, addUser, addToast, handleCloseForm]
  );

  // ── Delete Handlers ───────────────────────────────────────────────────────
  const handleDeleteClick = useCallback((user) => {
    setDeleteTarget(user); // Show the confirmation dialog
  }, []);

  const handleConfirmDelete = useCallback(async () => {
    if (!deleteTarget) return;
    const userName = deleteTarget.name;
    const success = await removeUser(deleteTarget.id);
    setDeleteTarget(null); // Close dialog
    if (success) {
      addToast(`${userName} has been deleted.`, "success");
    } else {
      addToast("Failed to delete user. Please try again.", "error");
    }
  }, [deleteTarget, removeUser, addToast]);

  const handleCancelDelete = useCallback(() => {
    setDeleteTarget(null);
  }, []);

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className={styles.page}>
      {/* ── Navigation ── */}
      <Navbar onAddUser={handleOpenCreate} />

      {/* ── Hero / Page Header ── */}
      <header className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroIcon}>
            <FiUsers size={28} />
          </div>
          <div>
            <h1 className={styles.heroTitle}>User Management</h1>
            <p className={styles.heroSubtitle}>
              Manage, search, and organize your team with ease.
            </p>
          </div>
        </div>
        {/* User count badge */}
        {!loading && !error && (
          <div className={styles.statBadge}>
            <span className={styles.statNumber}>{users.length}</span>
            <span className={styles.statLabel}>Total Users</span>
          </div>
        )}
      </header>

      {/* ── Main Content ── */}
      <main className={styles.main}>
        {/* Search & Controls toolbar */}
        {!loading && !error && (
          <div className={styles.toolbar}>
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
            <p className={styles.resultCount}>
              {filteredUsers.length} of {users.length} users
            </p>
          </div>
        )}

        {/* ── Loading State ── */}
        {loading && <Loader text="Fetching users..." />}

        {/* ── Error State ── */}
        {!loading && error && (
          <div className={styles.errorState}>
            <div className={styles.errorIcon}>
              <FiWifiOff size={36} />
            </div>
            <h2 className={styles.errorTitle}>Something Went Wrong</h2>
            <p className={styles.errorMessage}>{error}</p>
            <button
              className={styles.retryBtn}
              onClick={() => window.location.reload()}
            >
              Retry
            </button>
          </div>
        )}

        {/* ── User Grid ── */}
        {!loading && !error && (
          <UserList
            users={filteredUsers}
            onEdit={handleOpenEdit}
            onDelete={handleDeleteClick}
            searchQuery={searchQuery}
          />
        )}
      </main>

      {/* ── Modals & Dialogs ── */}
      <UserForm
        isOpen={formOpen}
        onClose={handleCloseForm}
        onSubmit={handleFormSubmit}
        initialData={editTarget}
        isLoading={actionLoading}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
        userName={deleteTarget?.name}
      />

      {/* ── Toast Notifications ── */}
      <Toast toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default Home;
