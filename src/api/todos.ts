import { apiClient } from './client'
import type { Todo, TodoList } from '../types/api'

export const todoApi = {
  fetchAll: async (): Promise<TodoList> => {
    const { data } = await apiClient.get<TodoList>('/todos')
    return data
  },

  fetchById: async (id: number): Promise<Todo> => {
    const { data } = await apiClient.get<Todo>(`/todos/${id}`)
    return data
  }
}
