import axios from 'axios'

const apiClient = axios.create({
  baseURL: '/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const apiService = {
  async getRoadmaps() {
    const response = await apiClient.get('/roadmaps')
    return response.data
  },

  async createRoadmap(data: any) {
    const response = await apiClient.post('/roadmaps', data)
    return response.data
  },

  async updateRoadmap(id: string, data: any) {
    const response = await apiClient.put(`/roadmaps/${id}`, data)
    return response.data
  },
}
