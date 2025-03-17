import { apiClient } from './client'
import type { User, QueryParams } from '../types/api'

export const userApi = {
  fetchUsers: async (params: QueryParams): Promise<User[]> => {
    const { data } = await apiClient.get<User[]>('/users', { params })
    return data
  }
}
