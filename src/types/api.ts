export interface Todo {
  id: number
  title: string
  completed: boolean
  userId: number
}

export interface User {
  id: number
  name: string
  email: string
}

export type TodoList = Todo[]

export interface ApiError {
  message: string
  code?: number
  timestamp?: string
}

export interface QueryParams {
  page?: number
  limit?: number
  sort?: 'asc' | 'desc'
}
