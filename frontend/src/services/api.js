import axios from 'axios'

const BASE_URL = `${import.meta.env.VITE_API_URL}/api`

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 60000,
})

// Add response interceptor for better error handling
api.interceptors.response.use(
  response => response,
  error => {
    if (error.code === 'ECONNABORTED') {
      throw new Error('Request timed out. The server is taking too long.')
    }
    if (error.response?.status === 403) {
      throw new Error('GitHub API rate limit hit. Try again in a minute.')
    }
    if (error.response?.status === 404) {
      throw new Error('GitHub user not found.')
    }
    throw error
  }
)

export const fetchProfile = async (username) => {
  const response = await api.get(`/analyze/profile/${username}`)
  return response.data
}

export const generateReport = async (username) => {
  const response = await api.post(`/analyze/${username}`)
  return response.data
}

export const getReport = async (username) => {
  const response = await api.get(`/report/${username}`)
  return response.data
}

export default api