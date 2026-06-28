/**
 * useUsers.js
 * Custom React hook for managing user state and API operations.
 * Abstracts all CRUD logic, loading, and error states away from UI components.
 */

import { useState, useEffect, useCallback } from "react";
import {
  fetchUsers,
  createUser,
  updateUser,
  deleteUser,
} from "../services/api";

const useUsers = () => {
  // ─── State ────────────────────────────────────────────────────────────────
  const [users, setUsers] = useState([]); // Full list of users from API
  const [loading, setLoading] = useState(true); // Loading state for initial fetch
  const [error, setError] = useState(null); // Error message string or null
  const [actionLoading, setActionLoading] = useState(false); // Loading state for CUD operations

  // ─── Fetch Users (on mount) ───────────────────────────────────────────────
  useEffect(() => {
    const loadUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetchUsers();
        setUsers(response.data);
      } catch (err) {
        // Set a user-friendly error message
        setError(
          err.response
            ? `Server error: ${err.response.status} - ${err.response.statusText}`
            : "Network error. Please check your internet connection and try again."
        );
      } finally {
        setLoading(false);
      }
    };

    loadUsers();
  }, []);

  // ─── Add User ─────────────────────────────────────────────────────────────
  /**
   * Send a POST request and optimistically add the new user to the list.
   * JSONPlaceholder returns a fake user with id=11, so we generate a unique ID.
   * @param {Object} userData - The user data from the form
   * @returns {Promise<boolean>} True on success, false on failure
   */
  const addUser = useCallback(async (userData) => {
    try {
      setActionLoading(true);
      const response = await createUser(userData);
      // Generate a unique ID since JSONPlaceholder always returns id=11
      const newUser = {
        ...response.data,
        id: Date.now(), // Use timestamp as a unique temporary ID
        ...userData,
      };
      // Prepend new user to the top of the list
      setUsers((prev) => [newUser, ...prev]);
      return true;
    } catch (err) {
      console.error("Failed to create user:", err);
      return false;
    } finally {
      setActionLoading(false);
    }
  }, []);

  // ─── Edit User ────────────────────────────────────────────────────────────
  /**
   * Send a PUT request and update the user in the local state.
   * @param {number|string} id - The user's ID to update
   * @param {Object} userData - The updated user data
   * @returns {Promise<boolean>} True on success, false on failure
   */
  const editUser = useCallback(async (id, userData) => {
    try {
      setActionLoading(true);
      await updateUser(id, userData);
      // Update the user in the local state without re-fetching
      setUsers((prev) =>
        prev.map((user) => (user.id === id ? { ...user, ...userData } : user))
      );
      return true;
    } catch (err) {
      console.error("Failed to update user:", err);
      return false;
    } finally {
      setActionLoading(false);
    }
  }, []);

  // ─── Remove User ──────────────────────────────────────────────────────────
  /**
   * Send a DELETE request and remove the user from local state.
   * @param {number|string} id - The user's ID to delete
   * @returns {Promise<boolean>} True on success, false on failure
   */
  const removeUser = useCallback(async (id) => {
    try {
      setActionLoading(true);
      await deleteUser(id);
      // Filter out the deleted user from the list
      setUsers((prev) => prev.filter((user) => user.id !== id));
      return true;
    } catch (err) {
      console.error("Failed to delete user:", err);
      return false;
    } finally {
      setActionLoading(false);
    }
  }, []);

  return {
    users,
    loading,
    error,
    actionLoading,
    addUser,
    editUser,
    removeUser,
  };
};

export default useUsers;
