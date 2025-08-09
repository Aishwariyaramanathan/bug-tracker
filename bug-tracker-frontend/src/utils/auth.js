// src/utils/auth.js
export const getUserFromToken = () => {
  const token = localStorage.getItem('token');
  if (!token) return null;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return {
      username: payload.sub,
      role: payload.role || payload.roles?.[0] || null
    };
  } catch (err) {
    console.error("Error decoding token:", err);
    return null;
  }
};
export const getUserRole = () => {
  const user = getUserFromToken();
  return user ? user.role : null;
};