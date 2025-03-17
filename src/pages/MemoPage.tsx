import { useState, useMemo, useRef, memo, FC } from 'react'
import { Box } from '@mui/material'

// 子组件的 Props 类型
interface ChildProps1 {
  text: string
}

// 使用 React.memo 包裹的箭头函数组件
const Child11: FC<ChildProps1> = ({ text }) => {
  const renderCount = useRef(0)
  renderCount.current++
  return (
    <div>
      <b>子组件1 渲染次数：{renderCount.current} </b>
      {text}
    </div>
  )
}

const Child12 = memo<ChildProps1>(({ text }) => {
  const renderCount = useRef(0)
  renderCount.current++
  return (
    <div>
      <b>子组件2 渲染次数：{renderCount.current} </b>
      {text}
    </div>
  )
})

// 父组件，基础类型
const MemoParent1: FC = () => {
  const [count, setCount] = useState(0)
  return (
    <div>
      <h1>单独使用示例</h1>
      <Box>父组件更新计数不会重新渲染子组件2但是会重新渲染子组件1</Box>
      <button onClick={() => setCount(count + 1)}>父组件计数：{count}</button>
      {/* 传递基本类型的 text，引用稳定 */}
      <Box margin={4} padding={4} sx={{ border: '1px solid #000' }}>
        <Child11 text="静态文本" />
        <Child12 text="静态文本" />
      </Box>
    </div>
  )
}

interface ChildProps2 {
  config: { theme: string }
}
const Child21: FC<ChildProps2> = ({ config }) => {
  const renderCount = useRef(0)
  renderCount.current++
  return (
    <div>
      <b>子组件1 渲染次数：{renderCount.current} </b>
      主题：{config.theme}
    </div>
  )
}
const Child22 = memo<ChildProps2>(({ config }) => {
  const renderCount = useRef(0)
  renderCount.current++
  return (
    <div>
      <b>子组件2 渲染次数：{renderCount.current} </b>
      主题：{config.theme}
    </div>
  )
})

// 父组件（独立页面）
const MemoParent2: FC = () => {
  const [count, setCount] = useState(0)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  // 用 useMemo 缓存对象
  const config = useMemo(() => ({ theme }), [theme])

  return (
    <div>
      <h1>结合使用示例</h1>
      <Box>父组件更新计数不会重新渲染子组件2但是会重新渲染子组件1</Box>
      <button onClick={() => setCount(count + 1)}>父组件计数：{count}</button>
      <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
        切换主题
      </button>
      <Box margin={4} padding={4} sx={{ border: '1px solid #000' }}>
        <Child21 config={config} />

        <Child22 config={config} />
      </Box>
    </div>
  )
}

const Child3 = memo<{ data: { value: number } }>(({ data }) => {
  const renderCount = useRef(0)
  renderCount.current++
  return (
    <div>
      <b>子组件1 渲染次数：{renderCount.current} </b>
      {`value: ${data.value}`}
    </div>
  )
})

// 父组件（未优化）
const ParentWithoutMemo = () => {
  const [data, setData] = useState({ value: 1 })
  return (
    <div>
      <h1>ParentWithoutMemo</h1>
      <button onClick={() => setData({ value: 1 })}>未优化：点击我</button>
      <Box my={4} padding={4} sx={{ border: '1px solid #000' }}>
        <Child3 data={data} />
      </Box>
    </div>
  )
}

// 父组件（优化后）
const ParentWithMemo = () => {
  const [data, setData] = useState({ value: 1 })
  const memoizedData = useMemo(() => ({ value: data.value }), [data.value])
  return (
    <div>
      <h1>ParentWithMemo</h1>
      <button onClick={() => setData({ value: 1 })}>优化后：点击我</button>
      <Box my={4} padding={4} sx={{ border: '1px solid #000' }}>
        <Child3 data={memoizedData} />
      </Box>
    </div>
  )
}

const MemoPage: FC = () => {
  return (
    <>
      <MemoParent1 />
      <MemoParent2 />
      <ParentWithoutMemo />
      <ParentWithMemo />
    </>
  )
}

export default MemoPage
