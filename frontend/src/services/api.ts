import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
} )

// Interceptor para adicionar token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const artistaService = {
  listarTodos: () => api.get('/artistas'),
  obterPorId: (id: number) => api.get(`/artistas/${id}`),
  criar: (data: any) => api.post('/artistas', data),
  atualizar: (id: number, data: any) => api.put(`/artistas/${id}`, data),
  deletar: (id: number) => api.delete(`/artistas/${id}`),
}

export const albumService = {
  listarTodos: () => api.get('/albuns'),
  obterPorId: (id: number) => api.get(`/albuns/${id}`),
  criar: (data: any) => api.post('/albuns', data),
  atualizar: (id: number, data: any) => api.put(`/albuns/${id}`, data),
  deletar: (id: number) => api.delete(`/albuns/${id}`),
}

export default api