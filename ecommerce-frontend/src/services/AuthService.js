import axios from 'axios';

const API_URL = '/api/auth/';

const login = (email, password) => {
  return axios.post(API_URL + 'login', { email, password }).then(res => res.data);
};

const register = (userData) => {
  return axios.post(API_URL + 'register', userData);
};

const verifyEmail = (token) => {
  return axios.get(API_URL + 'verify-email', { params: { token } });
};

const forgotPassword = (email) => {
  return axios.post(API_URL + 'forgot-password', null, { params: { email } });
};

const resetPassword = (token, newPassword) => {
  return axios.post(API_URL + 'reset-password', null, { params: { token, newPassword } });
};

const AuthService = { login, register, verifyEmail, forgotPassword, resetPassword };
export default AuthService;