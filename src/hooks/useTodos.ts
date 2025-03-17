import { useQuery } from '@tanstack/react-query'
import { todoApi } from '../api/todos'
import type { Todo, TodoList, ApiError } from '../types/api'

export const useTodos = () => {
  return useQuery<TodoList, ApiError>({
    queryKey: ['todos'],
    queryFn: todoApi.fetchAll,
    staleTime: 10_000
  })
}

export const useTodo = (id: number) => {
  return useQuery<Todo, ApiError>({
    queryKey: ['todo', id],
    queryFn: () => todoApi.fetchById(id),
    enabled: !!id
  })
}
