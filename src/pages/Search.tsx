import { useEffect, useState, useRef, FC } from 'react'
import { Subject } from 'rxjs'
import { debounceTime, switchMap } from 'rxjs/operators'
import {
  TextField,
  CircularProgress,
  List,
  ListItem,
  ListItemText
} from '@mui/material'
import { searchApi } from '../api/search'

const Search: FC = () => {
  const [results, setResults] = useState<number[]>([])
  const [loading, setLoading] = useState(false)
  const searchSubject = useRef(new Subject<string>())

  useEffect(() => {
    const subscription = searchSubject.current
      .pipe(
        debounceTime(100),
        switchMap(() => {
          setLoading(true)
          return searchApi()
        })
      )
      .subscribe({
        next: (res) => {
          setResults((prev) => [...prev, res])
          setLoading(false)
        },
        error: (err) => {
          setLoading(false)
          console.error(err)
        }
      })

    return () => subscription.unsubscribe()
  }, [])

  return (
    <div style={{ padding: 20 }}>
      <TextField
        label="输入测试"
        variant="outlined"
        fullWidth
        onChange={(e) => searchSubject.current.next(e.target.value)}
        sx={{ mb: 2 }}
      />

      {loading && <CircularProgress size={24} sx={{ marginLeft: 2 }} />}

      <List>
        {results.map((num, index) => (
          <ListItem key={index}>
            <ListItemText
              primary={`第 ${index + 1} 次调用结果`}
              secondary={`返回数值：${num}`}
            />
          </ListItem>
        ))}
      </List>
    </div>
  )
}

export default Search
