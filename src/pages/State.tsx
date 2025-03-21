import { useState, useEffect } from 'react'
import { Box } from '@mui/material'

const State = () => {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('')

  // 场景 1：依赖空数组（仅初始渲染执行）
  useEffect(() => {
    console.log('Effect 1: 初始化')
  }, [])

  // 场景 2：依赖 count（count 变化时执行）
  useEffect(() => {
    console.log(`Effect 2: count 变化 → ${count}`)
  }, [count])

  // 场景 3：无依赖数组（每次渲染执行）
  useEffect(() => {
    console.log('Effect 3: 每次渲染')
  })

  return (
    <Box my={4} padding={4} sx={{ border: '1px solid #000' }}>
      <p>
        Count: {count} | Name: {name}
      </p>
      <Box my={4} padding={4} sx={{ border: '1px solid #000' }}>
        <button onClick={() => setCount(count + 1)}>Update Count</button>
      </Box>
      <Box my={4} padding={4} sx={{ border: '1px solid #000' }}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type name"
        />
      </Box>
    </Box>
  )
}

export default State
