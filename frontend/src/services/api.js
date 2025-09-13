import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: API,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// Personal Information API
export const personalInfoAPI = {
  get: async () => {
    const response = await apiClient.get('/personal-info');
    return response.data;
  },
  update: async (data) => {
    const response = await apiClient.put('/personal-info', data);
    return response.data;
  }
};

// Work Experience API
export const workExperienceAPI = {
  getAll: async () => {
    const response = await apiClient.get('/work-experience');
    return response.data;
  },
  create: async (data) => {
    const response = await apiClient.post('/work-experience', data);
    return response.data;
  },
  update: async (id, data) => {
    const response = await apiClient.put(`/work-experience/${id}`, data);
    return response.data;
  },
  delete: async (id) => {
    const response = await apiClient.delete(`/work-experience/${id}`);
    return response.data;
  }
};

// Projects API
export const projectsAPI = {
  getAll: async () => {
    const response = await apiClient.get('/projects');
    return response.data;
  },
  create: async (data) => {
    const response = await apiClient.post('/projects', data);
    return response.data;
  },
  update: async (id, data) => {
    const response = await apiClient.put(`/projects/${id}`, data);
    return response.data;
  },
  delete: async (id) => {
    const response = await apiClient.delete(`/projects/${id}`);
    return response.data;
  }
};

// Skills API
export const skillsAPI = {
  get: async () => {
    const response = await apiClient.get('/skills');
    return response.data;
  },
  update: async (data) => {
    const response = await apiClient.put('/skills', data);
    return response.data;
  }
};

// About API
export const aboutAPI = {
  get: async () => {
    const response = await apiClient.get('/about');
    return response.data;
  },
  update: async (data) => {
    const response = await apiClient.put('/about', data);
    return response.data;
  }
};

// Contact API
export const contactAPI = {
  submit: async (data) => {
    const response = await apiClient.post('/contact', data);
    return response.data;
  },
  getSubmissions: async () => {
    const response = await apiClient.get('/contact-submissions');
    return response.data;
  }
};

// Utility function to handle API errors
export const handleAPIError = (error) => {
  if (error.response) {
    // Server responded with error status
    return {
      message: error.response.data.detail || 'An error occurred',
      status: error.response.status
    };
  } else if (error.request) {
    // Request was made but no response received
    return {
      message: 'Unable to connect to server. Please try again later.',
      status: 'network_error'
    };
  } else {
    // Something else happened
    return {
      message: 'An unexpected error occurred',
      status: 'unknown_error'
    };
  }
};

export default apiClient;