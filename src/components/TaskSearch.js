// src/components/TaskSearch.js
import React from 'react';
import { TextField, Box } from '@mui/material';

const TaskSearch = ({ searchTerm, setSearchTerm }) => {
  return (
    <Box
      my={4}
      px={2}
      display="flex"
      justifyContent="center"
      alignItems="center"
      sx={{ direction: 'rtl' }}
    >
      <TextField
        label="ابحث عن مهمة..."
        variant="outlined"
        fullWidth
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        sx={{
          maxWidth: '700px',
          backgroundColor: '#fff',
          borderRadius: '10px',
          boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
          '& input': {
            textAlign: 'right',
            paddingRight: '16px',
          },
          '& label': {
            right: 16,
            left: 'auto',
            transformOrigin: 'top right',
          },
        }}
        inputProps={{
          style: { fontSize: '16px' },
        }}
      />
    </Box>
  );
};

export default TaskSearch;