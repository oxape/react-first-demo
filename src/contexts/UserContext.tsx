import { createContext, useContext } from 'react'
import UserStore from '../stores/userStore'

const UserContext = createContext<UserStore | null>(null)

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const userStore = new UserStore()
  return (
    <UserContext.Provider value={userStore}>
      {children}
    </UserContext.Provider>
  )
}

export const useUserStore = () => {
  const store = useContext(UserContext)
  if (!store) {
    throw new Error('useUserStore must be used within a UserProvider')
  }
  return store
}
