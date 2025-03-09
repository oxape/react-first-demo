import { createContext } from 'react'

export interface User {
  id: string
  name: string
}

type UserContextType = {
  user: User
  setUser: (user: User) => void // 更新整个用户对象
  setUserName: (name: string) => void // 仅更新用户名
}

export const UserContext = createContext<UserContextType>({
  user: { id: '', name: 'Guest' },
  setUser: () => console.warn('未提供 UserProvider'),
  setUserName: () => console.warn('未提供 UserProvider')
})
