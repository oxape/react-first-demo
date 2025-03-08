import { createBrowserRouter } from 'react-router-dom';
import App from './App';
import Home from './pages/Home';
import Counter from './pages/Counter';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: 'counter',
        element: <Counter />
      }
    ]
  }
]);

export default router;
