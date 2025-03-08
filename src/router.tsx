import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Home from './pages/Home'
import Counter from './pages/Counter'
import Settings from './pages/Settings'
import { UserContextModule } from './contexts/UserContext'
const { Provider } = UserContextModule

const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <Provider>
        <App />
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
        path: 'settings',
        element: <Settings />
      }
    ]
  }
])

export default router
