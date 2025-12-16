import axios from 'axios'

// Docker 환경에서는 nginx가 프록시하므로 상대 경로 사용
// 로컬 개발 시에는 환경 변수 또는 localhost 사용
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const getBoards = async (page = 1, limit = 10) => {
  const response = await api.get('/boards', {
    params: { page, limit }
  })
  return response.data
}

export const getBoard = async (id) => {
  const response = await api.get(`/boards/${id}`)
  return response.data
}

export const createBoard = async (boardData) => {
  const response = await api.post('/boards', boardData)
  return response.data
}

export const updateBoard = async (id, boardData) => {
  const response = await api.put(`/boards/${id}`, boardData)
  return response.data
}

export const deleteBoard = async (id) => {
  const response = await api.delete(`/boards/${id}`)
  return response.data
}

