/**
 * Xcelerate Frontend API Service Layer
 * Connects React UI components to FastAPI backend.
 * Uses VITE_API_URL environment variable with fallback to local development URL.
 */

const getApiBaseUrl = (rawUrl) => {
  const defaultUrl = 'http://localhost:8000/api/v1';
  if (!rawUrl || typeof rawUrl !== 'string') return defaultUrl;

  let url = rawUrl.trim().replace(/\/+$/, '');
  if (!url) return defaultUrl;

  // 1. Add protocol if missing
  if (!/^https?:\/\//i.test(url)) {
    const isLocal = url.startsWith('localhost') || url.startsWith('127.0.0.1');
    url = `${isLocal ? 'http' : 'https'}://${url}`;
  }

  // 2. Prevent Mixed Content Errors: upgrade HTTP to HTTPS for remote production hosts
  const isWebpageHttps = typeof window !== 'undefined' && window.location?.protocol === 'https:';
  const isLocalhost = url.includes('localhost') || url.includes('127.0.0.1');

  if ((isWebpageHttps || !isLocalhost) && url.startsWith('http://') && !isLocalhost) {
    url = url.replace(/^http:\/\//i, 'https://');
  }

  // 3. Ensure API v1 path suffix
  if (!url.endsWith('/api/v1')) {
    url = `${url}/api/v1`;
  }

  return url;
};

export const API_BASE_URL = getApiBaseUrl(import.meta.env?.VITE_API_URL);


let authToken = localStorage.getItem('xcelerate_jwt_token') || null;


export const setAuthToken = (token) => {
  authToken = token;
  if (token) {
    localStorage.setItem('xcelerate_jwt_token', token);
  } else {
    localStorage.removeItem('xcelerate_jwt_token');
  }
};

export const clearAuthSession = () => {
  authToken = null;
  if (typeof window !== 'undefined') {
    localStorage.removeItem('xcelerate_jwt_token');
    sessionStorage.clear();
  }
};

export const getAuthToken = () => authToken;

const defaultHeaders = () => {
  const headers = { 'Content-Type': 'application/json' };
  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }
  return headers;
};

export const api = {
  // Auth API
  async login(email, password) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      if (!res.ok) {
        let errorDetail = 'Incorrect email or password.';
        try {
          const errorData = await res.json();
          if (errorData?.detail) errorDetail = errorData.detail;
        } catch (_) {}
        throw new Error(errorDetail);
      }
      const data = await res.json();
      setAuthToken(data.access_token);
      return data.user;
    } catch (err) {
      if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
        throw new Error('Backend authentication server is offline. Please start the backend API.');
      }
      throw err;
    }
  },

  async register(name, email, password, role = 'Learner') {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role })
      });
      if (!res.ok) {
        let errorDetail = 'Registration failed. User with this email may already exist.';
        try {
          const errorData = await res.json();
          if (errorData?.detail) errorDetail = errorData.detail;
        } catch (_) {}
        throw new Error(errorDetail);
      }
      const data = await res.json();
      setAuthToken(data.access_token);
      return data.user;
    } catch (err) {
      if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
        throw new Error('Backend authentication server is offline. Please start the backend API.');
      }
      throw err;
    }
  },

  async getMe() {
    if (!authToken) return null;
    try {
      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: defaultHeaders()
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async switchRole(targetRole) {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/switch-role`, {
        method: 'POST',
        headers: defaultHeaders(),
        body: JSON.stringify({ targetRole })
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  // Courses API
  async getCourses(category = '', search = '', level = '') {
    try {
      const params = new URLSearchParams();
      if (category) params.append('category', category);
      if (search) params.append('search', search);
      if (level) params.append('level', level);

      const res = await fetch(`${API_BASE_URL}/courses?${params.toString()}`);
      if (!res.ok) throw new Error('Failed to fetch courses');
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async getCourseDetail(courseId) {
    try {
      const res = await fetch(`${API_BASE_URL}/courses/${courseId}`);
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async toggleBookmark(courseId) {
    try {
      const res = await fetch(`${API_BASE_URL}/courses/${courseId}/bookmark`, {
        method: 'POST',
        headers: defaultHeaders()
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  // Checkout & Enrollments API
  async processCheckout(courseId, amount, paymentMethod = 'card') {
    try {
      const res = await fetch(`${API_BASE_URL}/checkout/process`, {
        method: 'POST',
        headers: defaultHeaders(),
        body: JSON.stringify({ courseId, amount, paymentMethod })
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async getMyCourses() {
    try {
      const res = await fetch(`${API_BASE_URL}/enrollments/my-courses`, {
        headers: defaultHeaders()
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async toggleLesson(courseId, lessonId, completed) {
    try {
      const res = await fetch(`${API_BASE_URL}/enrollments/${courseId}/lessons/toggle`, {
        method: 'POST',
        headers: defaultHeaders(),
        body: JSON.stringify({ lesson_id: lessonId, completed })
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  // Leaderboard API
  async getLeaderboard() {
    try {
      const res = await fetch(`${API_BASE_URL}/leaderboard`);
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  // Community API
  async getCommunityThreads(channel = '', search = '') {
    try {
      const params = new URLSearchParams();
      if (channel) params.append('channel', channel);
      if (search) params.append('search', search);

      const res = await fetch(`${API_BASE_URL}/community?${params.toString()}`);
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async createCommunityThread(title, channel, content) {
    try {
      const res = await fetch(`${API_BASE_URL}/community`, {
        method: 'POST',
        headers: defaultHeaders(),
        body: JSON.stringify({ title, channel, content })
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async postAnswer(threadId, content) {
    try {
      const res = await fetch(`${API_BASE_URL}/community/${threadId}/answers`, {
        method: 'POST',
        headers: defaultHeaders(),
        body: JSON.stringify({ content })
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  async upvoteThread(threadId) {
    try {
      const res = await fetch(`${API_BASE_URL}/community/${threadId}/upvote`, {
        method: 'POST',
        headers: defaultHeaders()
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      return null;
    }
  },

  // Tutor Analytics API
  async getTutorAnalytics() {
    try {
      const res = await fetch(`${API_BASE_URL}/tutor/analytics`, {
        headers: defaultHeaders()
      });
      if (!res.ok) return null;
      return await res.json();
    } catch (err) {
      return null;
    }
  }
};
