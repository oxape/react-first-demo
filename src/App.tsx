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
  AppBar,
  Typography,
  Toolbar,
  IconButton,
  useTheme,
  useMediaQuery
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import HomeIcon from '@mui/icons-material/Home'
import CounterIcon from '@mui/icons-material/Calculate'
// import SettingsIcon from '@mui/icons-material/Settings'
import { Link, Outlet } from 'react-router-dom'
import { useContext } from 'react'
import { UserContext } from './contexts/UserContext'

const drawerWidth = 240

const backgroundColor = '#2196f3'

function App() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const [mobileOpen, setMobileOpen] = useState(false)
  const [isCollapsed, setIsCollapsed] = useState(false)
  const { user } = useContext(UserContext)

  const menuItems = [
    { text: 'Home', icon: <HomeIcon />, path: '/' },
    { text: 'Counter', icon: <CounterIcon />, path: '/counter' },
    { text: 'State', icon: <HomeIcon />, path: '/state' },
    { text: 'Memo', icon: <HomeIcon />, path: '/memo' },
    { text: 'Search', icon: <HomeIcon />, path: '/search' },
    { text: 'Settings', icon: <HomeIcon />, path: '/settings' }
  ]

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />
      <Box
        component="nav"
        sx={{
          width: { sm: isCollapsed ? 64 : drawerWidth },
          flexShrink: { sm: 0 }
        }}
      >
        <Drawer
          variant={isMobile ? 'temporary' : 'permanent'}
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true // Better open performance on mobile.
          }}
          sx={{
            backgroundColor,
            '& .MuiDrawer-paper': {
              width: { sm: isCollapsed ? 64 : drawerWidth },
              boxSizing: 'border-box',
              overflowX: 'hidden',
              transition: theme.transitions.create('width', {
                easing: theme.transitions.easing.sharp,
                duration: theme.transitions.duration.leavingScreen
              })
            }
          }}
        >
          <AppBar
            position="static"
            sx={{ '& .MuiToolbar-root': { padding: 2.5 } }}
          >
            <Toolbar
              sx={{
                minHeight: '64px !important', // 确保Toolbar高度
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-start'
                /*
                // px: 2.5 // 调整内边距，直接设置px会被媒体查询类覆盖，要么使用放在AppBar内部，使用& .MuiToolbar-root修改
                要么使用disableGutters禁用内边距
                */
              }}
            >
              <IconButton
                onClick={() => setIsCollapsed(!isCollapsed)}
                sx={{
                  '&:active': {
                    // 去掉激活（点击）状态下的背景颜色变化
                    backgroundColor: 'transparent',
                    // 去掉激活状态下可能有的阴影等效果
                    boxShadow: 'none'
                  },
                  '&:focus': {
                    // 去掉聚焦状态下的样式变化
                    outline: 'none'
                  },
                  px: 0,
                  pt: 0,
                  pb: 0
                }}
              >
                <MenuIcon />
              </IconButton>
            </Toolbar>
          </AppBar>
          <List>
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding>
                <ListItemButton
                  component={Link}
                  to={item.path}
                  sx={{
                    minHeight: 48,
                    justifyContent: isCollapsed ? 'center' : 'initial',
                    px: 2.5
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 0,
                      mr: isCollapsed ? 'auto' : 3,
                      justifyContent: 'center'
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    sx={{ opacity: isCollapsed ? 0 : 1 }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` }
        }}
      >
        <Toolbar>
          {isMobile && (
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2 }}
            >
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Welcome, {user.name}
          </Typography>
        </Toolbar>
        <Outlet />
      </Box>
    </Box>
  )
}

export default App
