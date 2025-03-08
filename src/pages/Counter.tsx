import { observer } from 'mobx-react-lite';
import { Button, Typography, Box } from '@mui/material';
import counterStore from '../stores/counterStore';

const Counter = observer(() => {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      <Typography variant="h4" gutterBottom>
        Counter
      </Typography>
      <Typography variant="h6">Count: {counterStore.count}</Typography>
      <Box sx={{ display: 'flex', gap: 2 }}>
        <Button 
          variant="contained" 
          onClick={() => counterStore.increment()}
        >
          Increment
        </Button>
        <Button 
          variant="contained" 
          onClick={() => counterStore.decrement()}
        >
          Decrement
        </Button>
        <Button 
          variant="outlined" 
          onClick={() => counterStore.reset()}
        >
          Reset
        </Button>
      </Box>
    </Box>
  );
});

export default Counter;
