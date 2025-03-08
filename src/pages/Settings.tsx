import { observer } from 'mobx-react-lite'
import { useState } from 'react'
import { TextField, Button, Typography, Box } from '@mui/material'
import { UserContextModule } from '../contexts/UserContext'
const { useUser } = UserContextModule

const Settings = observer(() => {
  const userStore = useUser()
  const [newUsername, setNewUsername] = useState('')

  const handleSave = () => {
    userStore.setUsername(newUsername)
    setNewUsername('')
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>
      <Typography variant="body1">
        Current Username: {userStore.username}
      </Typography>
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
