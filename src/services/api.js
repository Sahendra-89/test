/**
 * api.js
 * Centralized API service for communicating with JSONPlaceholder.
 * All HTTP requests (GET, POST, PUT, DELETE) go through here.
 */

import axios from "axios";

// Base URL for the JSONPlaceholder API
const BASE_URL = "https://jsonplaceholder.typicode.com";

// Create a reusable axios instance with default config
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10-second timeout for requests
});

// ─── User API Functions ─────────────────────────────────────────────────────

/**
 * Fetch all users from the API.
 * @returns {Promise} Axios promise resolving to user list
 */
export const fetchUsers = () => api.get("/users");

/**
 * Fetch a single user by ID.
 * @param {number|string} id - The user's ID
 * @returns {Promise} Axios promise resolving to a single user
 */
export const fetchUserById = (id) => api.get(`/users/${id}`);

/**
 * Create a new user via POST request.
 * NOTE: JSONPlaceholder doesn't persist data; it returns a mock response.
 * @param {Object} userData - The user data to create
 * @returns {Promise} Axios promise resolving to created user
 */
export const createUser = (userData) => api.post("/users", userData);

/**
 * Update an existing user via PUT request.
 * @param {number|string} id - The user's ID to update
 * @param {Object} userData - The updated user data
 * @returns {Promise} Axios promise resolving to updated user
 */
export const updateUser = (id, userData) => api.put(`/users/${id}`, userData);

/**
 * Delete a user by ID via DELETE request.
 * @param {number|string} id - The user's ID to delete
 * @returns {Promise} Axios promise
 */
export const deleteUser = (id) => api.delete(`/users/${id}`);

export default api;
