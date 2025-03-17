import axios from 'axios'

export const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 1000,
  headers: { 'Content-Type': 'application/json' }
})

// 统一错误处理
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (axios.isAxiosError(error)) {
      return Promise.reject({
        message: error.response?.data?.message || 'API Error',
        code: error.response?.status,
        timestamp: new Date().toISOString()
      })
    }
    return Promise.reject(error)
  }
)
