import axios from 'axios';

const api = axios.create({
  baseURL: '/api'
});

// اضافه کردن توکن در صورت وجود
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// مدیریت خطاها
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // فقط وقتی 401 اتفاق بیفتد که کاربر قبلاً توکن داشته
    if (error.response?.status === 401) {
      const token = localStorage.getItem('token');
      if (token) {
        // توکن منقضی یا نامعتبر – حذف و هدایت به لاگین
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
      // اگر توکن نداشته باشد، 401 طبیعی است (مثلاً صفحات عمومی)، redirect نمی‌کنیم
    }
    return Promise.reject(error);
  }
);

export default api;