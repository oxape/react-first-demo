import { createContext, useContext } from 'react'
import UserStore from '../stores/userStore'

const UserContext = createContext<UserStore | null>(null)

const UserContextProvider = ({ children }: { children: React.ReactNode }) => {
  const userStore = new UserStore()
  return (
    <UserContext.Provider value={userStore}>{children}</UserContext.Provider>
  )
}

const useUserContext = () => {
  const store = useContext(UserContext)
  if (!store) {
    throw new Error('useUserContext must be used within a UserContextProvider')
  }
  return store
}

export const UserContextModule = {
  Provider: UserContextProvider,
  useUser: useUserContext
}
