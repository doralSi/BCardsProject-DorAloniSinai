import axios from "axios";

const API_BASE = "https://monkfish-app-z9uza.ondigitalocean.app/bcard2/users";

/**
 * Get all users (admin only)
 */
export const getAllUsers = (token) =>
  axios.get(API_BASE, {
    headers: { "x-auth-token": token },
  });

/**
 * Update user role (business <-> regular)
 * Accepts userId and boolean isBusiness
 */
export const updateUserRole = (userId, isBusiness, token) =>
  axios.patch(
    `${API_BASE}/${userId}`,
    { isBusiness },
    { headers: { "x-auth-token": token } }
  );

/**
 * Delete a user (except admin users)
 */
export const deleteUser = (userId, token) =>
  axios.delete(`${API_BASE}/${userId}`, {
    headers: { "x-auth-token": token },
  });
