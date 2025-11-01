import axios from 'axios';

// Create axios instance
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authApi = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => api.post('/auth/logout'),
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  forgotPassword: (email) => api.post('/auth/forgot-password', email),
  resetPassword: (data) => api.post('/auth/reset-password', data),
  verifyOTP: (data) => api.post('/auth/verify-otp', data),
  resendOTP: (phone) => api.post('/auth/resend-otp', { phone }),
};

// Vehicle API
export const vehicleApi = {
  getVehicles: (params) => api.get('/vehicles', { params }),
  getVehicle: (id) => api.get(`/vehicles/${id}`),
  searchVehicles: (searchParams) => api.get('/vehicles', { params: searchParams }),
  checkAvailability: (id, params) => api.get(`/vehicles/${id}/availability`, { params }),
  getNearbyVehicles: (params) => api.get('/vehicles/nearby', { params }),
  getPopularVehicles: (limit) => api.get('/vehicles/popular', { params: { limit } }),
  getFeaturedVehicles: () => api.get('/vehicles/featured'),
  getVehiclesByCategory: (category) => api.get(`/vehicles/category/${category}`),
  addToFavorites: (vehicleId) => api.post(`/users/favorites/${vehicleId}`),
  removeFromFavorites: (vehicleId) => api.delete(`/users/favorites/${vehicleId}`),
  getFavorites: () => api.get('/users/favorites'),
};

// Booking API
export const bookingApi = {
  createBooking: (bookingData) => api.post('/bookings', bookingData),
  getBookings: (params) => api.get('/bookings', { params }),
  getBooking: (id) => api.get(`/bookings/${id}`),
  updateBooking: (id, data) => api.put(`/bookings/${id}`, data),
  cancelBooking: (id, reason) => api.delete(`/bookings/${id}`, { data: { reason } }),
  extendBooking: (id, data) => api.post(`/bookings/${id}/extend`, data),
  getBookingHistory: () => api.get('/bookings/history'),
  downloadInvoice: (id) => api.get(`/bookings/${id}/invoice`, { responseType: 'blob' }),
};

// Payment API
export const paymentApi = {
  createPayment: (paymentData) => api.post('/payments/create', paymentData),
  verifyPayment: (verificationData) => api.post('/payments/verify', verificationData),
  getPaymentHistory: (params) => api.get('/payments/history', { params }),
  refundPayment: (paymentId, data) => api.post(`/payments/${paymentId}/refund`, data),
  getPaymentMethods: () => api.get('/payments/methods'),
};

// Promo Code API
export const promoApi = {
  validatePromoCode: (code, bookingData) => api.post('/promo/validate', { code, ...bookingData }),
  getAvailablePromoCodes: () => api.get('/promo/available'),
};

// Review API
export const reviewApi = {
  addReview: (reviewData) => api.post('/reviews', reviewData),
  getVehicleReviews: (vehicleId, params) => api.get(`/reviews/vehicle/${vehicleId}`, { params }),
  getUserReviews: (params) => api.get('/reviews/user', { params }),
  updateReview: (id, data) => api.put(`/reviews/${id}`, data),
  deleteReview: (id) => api.delete(`/reviews/${id}`),
};

// User API
export const userApi = {
  updateProfile: (data) => api.put('/users/profile', data),
  uploadKYC: (kycData) => api.post('/users/kyc', kycData),
  getKYCStatus: () => api.get('/users/kyc/status'),
  updatePreferences: (preferences) => api.put('/users/preferences', preferences),
  getWalletBalance: () => api.get('/users/wallet'),
  getWalletTransactions: (params) => api.get('/users/wallet/transactions', { params }),
  addMoney: (amount, paymentMethod) => api.post('/users/wallet/add', { amount, paymentMethod }),
};

// Upload API
export const uploadApi = {
  uploadImage: (formData) => api.post('/upload/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  uploadDocument: (formData) => api.post('/upload/document', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteFile: (fileId) => api.delete(`/upload/${fileId}`),
};

// Notification API
export const notificationApi = {
  getNotifications: (params) => api.get('/notifications', { params }),
  markAsRead: (id) => api.patch(`/notifications/${id}/read`),
  markAllAsRead: () => api.patch('/notifications/read-all'),
  deleteNotification: (id) => api.delete(`/notifications/${id}`),
  updatePreferences: (preferences) => api.put('/notifications/preferences', preferences),
};

// Location API
export const locationApi = {
  getCities: () => api.get('/locations/cities'),
  getStates: () => api.get('/locations/states'),
  searchLocations: (query) => api.get('/locations/search', { params: { q: query } }),
  getNearbyLocations: (lat, lng, radius) => api.get('/locations/nearby', {
    params: { latitude: lat, longitude: lng, radius }
  }),
};

// Support API
export const supportApi = {
  createTicket: (ticketData) => api.post('/support/tickets', ticketData),
  getTickets: (params) => api.get('/support/tickets', { params }),
  getTicket: (id) => api.get(`/support/tickets/${id}`),
  updateTicket: (id, data) => api.put(`/support/tickets/${id}`, data),
  addMessage: (ticketId, message) => api.post(`/support/tickets/${ticketId}/messages`, { message }),
  getFAQs: () => api.get('/support/faqs'),
  getHelpCategories: () => api.get('/support/categories'),
};

// Analytics API (for user dashboard)
export const analyticsApi = {
  getUserStats: () => api.get('/analytics/user'),
  getBookingTrends: (period) => api.get('/analytics/bookings', { params: { period } }),
  getSpendingAnalysis: (period) => api.get('/analytics/spending', { params: { period } }),
};

// Utility functions
export const apiUtils = {
  // Convert file to base64
  fileToBase64: (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  },

  // Create FormData for file uploads
  createFormData: (data) => {
    const formData = new FormData();
    Object.keys(data).forEach(key => {
      if (data[key] instanceof File) {
        formData.append(key, data[key]);
      } else if (Array.isArray(data[key])) {
        data[key].forEach((item, index) => {
          formData.append(`${key}[${index}]`, item);
        });
      } else if (typeof data[key] === 'object' && data[key] !== null) {
        formData.append(key, JSON.stringify(data[key]));
      } else {
        formData.append(key, data[key]);
      }
    });
    return formData;
  },

  // Format error messages
  formatError: (error) => {
    if (error.response?.data?.errors) {
      return Object.values(error.response.data.errors).flat().join(', ');
    }
    return error.response?.data?.message || error.message || 'An error occurred';
  },

  // Check if request is successful
  isSuccess: (response) => {
    return response?.data?.success === true;
  },

  // Extract data from response
  extractData: (response) => {
    return response?.data?.data || response?.data;
  },
};

export default api;
