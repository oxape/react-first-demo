import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import Counter from './pages/Counter'
import Settings from './pages/Settings'
import Memo from './pages/Memo'
import Search from './pages/Search'
import State from './pages/State'
import { UserProvider } from './contexts/UserProvider'
import { QueryProvider } from './contexts/QueryClientProvider'

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <UserProvider>
        <QueryProvider>
          <App />
        </QueryProvider>
      </UserProvider>
    ),
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'counter',
        element: <Counter />
      },
      {
        path: 'state',
        element: <State />
      },
      {
        path: 'memo',
        element: <Memo />
      },
      {
        path: 'search',
        element: <Search />
      },
      {
        path: 'settings',
        element: <Settings />
      }
    ]
  }
])

export default router
