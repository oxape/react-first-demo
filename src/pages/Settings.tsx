import { observer } from 'mobx-react-lite'
import { useState, useContext } from 'react'
import { TextField, Button, Typography, Box } from '@mui/material'
import { UserContext } from '../contexts/UserContext'

const Settings = observer(() => {
  const { user, setUser } = useContext(UserContext)
  const [newUsername, setNewUsername] = useState('')

  const handleSave = () => {
    setUser({ ...user, name: newUsername })
    setNewUsername('')
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>
      <Typography variant="body1">Current Username: {user.name}</Typography>
      <TextField
        label="New Username"
        value={newUsername}
        onChange={(e) => setNewUsername(e.target.value)}
      />
      <Button variant="contained" onClick={handleSave}>
        Save
      </Button>
    </Box>
  )
})

export default Settings
