import { useState, useMemo } from 'react'
import { User, UserContext } from './UserContext'

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User>({ id: '1', name: 'Guest' })

  // 专门更新 name 的方法
  const setUserName = (name: string) => {
    setUser((prev) => ({ ...prev, name })) // 保留其他属性
  }

  // 使用 useMemo 优化性能
  const value = useMemo(() => ({ user, setUser, setUserName }), [user])

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>
}
