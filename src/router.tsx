import { createBrowserRouter } from 'react-router-dom'
import App from './App'
import Counter from './pages/Counter'

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Counter />
      },
      {
        path: 'counter',
        element: <Counter />
      }
    ]
  }
])

export default router
