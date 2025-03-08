import { useState } from 'react'
import {
  Box,
  CssBaseline,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar
} from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'
import CounterIcon from '@mui/icons-material/Calculate'
import Home from './pages/Home'
import Counter from './pages/Counter'

const drawerWidth = 240

function App() {
  const [currentPage, setCurrentPage] = useState('home')

  const menuItems = [
    { text: 'Home', icon: <HomeIcon />, page: 'home' },
    { text: 'Counter', icon: <CounterIcon />, page: 'counter' }
  ]

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />
      case 'counter':
        return <Counter />
      default:
        return <Home />
    }
  }

  const drawer = (
    <div>
      <Toolbar />
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton onClick={() => setCurrentPage(item.page)}>
              <ListItemIcon>{item.icon}</ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  )

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: drawerWidth,
            boxSizing: 'border-box'
          }
        }}
      >
        {drawer}
      </Drawer>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` }
        }}
      >
        <Toolbar />
        {renderPage()}
      </Box>
    </Box>
  )
}

export default App
