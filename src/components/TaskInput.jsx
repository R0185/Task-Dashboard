import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTask } from '../redux/tasksSlice';
import { Box, TextField, Button, Typography } from '@mui/material';
import { useLocation } from 'react-router-dom';
import './taskinput.css';

const TaskInput = () => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const dispatch = useDispatch();
  const location = useLocation();

  // إخفاء النموذج في الصفحات الفرعية
  const hiddenPaths = ['/completed', '/incomplete'];
  if (hiddenPaths.includes(location.pathname)) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedDescription = description.trim();

    if (!trimmedTitle) return;

    dispatch(addTask({
      id: Date.now(),
      title: trimmedTitle,
      description: trimmedDescription || '' // نرسل وصف فارغ إن لم يُكتب
    }));

    setTitle('');
    setDescription('');
  };

  return (
    <Box component="form" onSubmit={handleSubmit} className="task-input">
      <Typography variant="h6" className="task-input-title">إضافة مهمة جديدة</Typography>
      <TextField
        label="عنوان المهمة"
        variant="outlined"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        fullWidth
        className="input-field"
        required
      />
      <TextField
        label="وصف المهمة (اختياري)"
        variant="outlined"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        fullWidth
        multiline
        rows={2}
        className="input-field"
      />
      <Button type="submit" variant="contained" className="add-btn">
        إضافة
      </Button>
    </Box>
  );
};

export default TaskInput;