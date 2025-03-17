import { Typography } from '@mui/material'
import { useTodos } from '../hooks/useTodos'

const Home = () => {
  const { data, isLoading, isError, error } = useTodos()

  return (
    <>
      <Typography variant="h4" gutterBottom>
        Welcome to the Home Page
      </Typography>
      <Typography variant="body1">
        This is the main page of the application. Use the sidebar to navigate.
      </Typography>
      {isLoading ? (
        <div>Loading...</div>
      ) : isError ? (
        error?.message
      ) : (
        <div className="container">
          <h1>Todos</h1>
          <ul>
            {data
              ?.filter((todo) => {
                return todo.title.toLowerCase().includes('delectus')
              })
              .map((todo) => <li key={todo.id}>{todo.title}</li>)}
          </ul>
        </div>
      )}
    </>
  )
}

export default Home
