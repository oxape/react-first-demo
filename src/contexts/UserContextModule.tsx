import { UserContextProvider, useUserContext } from './UserContext'

export const UserContextModule = {
  Provider: UserContextProvider,
  useUser: useUserContext
}
