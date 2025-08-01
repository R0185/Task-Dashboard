import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { removeTask, toggleComplete, editTask } from '../redux/tasksSlice';
import {
  Card, CardContent, IconButton, TextField, Button
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import EditIcon from '@mui/icons-material/Edit';
import SaveIcon from '@mui/icons-material/Save';
import { toast } from 'react-toastify';

const TaskCard = ({ task }) => {
  const dispatch = useDispatch();
  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(task.title);
  const [editedDescription, setEditedDescription] = useState(task.description);

  const handleDelete = () => {
    dispatch(removeTask(task.id));
    toast.error('تم حذف المهمة بنجاح');
  };

  const handleToggleComplete = () => {
    dispatch(toggleComplete(task.id));
    toast.info `(تم ${task.completed ? 'إلغاء الإنجاز' : 'إنجاز'} المهمة)`;
  };

  const handleSave = () => {
    dispatch(editTask({
      id: task.id,
      newTitle: editedTitle,
      newDescription: editedDescription
    }));
    toast.success('تم تعديل المهمة بنجاح');
    setIsEditing(false);
  };

  const formatDate = (isoDate) => {
    return new Date(isoDate).toLocaleString('ar-EG', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  };

  return (
    <Card className={`task-card ${task.completed ? 'completed' : ''}`}>
      <CardContent>
        {isEditing ? (
          <>
            <TextField
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              fullWidth
              margin="dense"
              label="عنوان المهمة"
            />
            <TextField
              value={editedDescription}
              onChange={(e) => setEditedDescription(e.target.value)}
              fullWidth
              margin="dense"
              label="الوصف"
            />
            <div className="task-actions">
              <Button
                onClick={handleSave}
                variant="contained"
                color="primary"
                startIcon={<SaveIcon />}
              >
                حفظ
              </Button>
            </div>
          </>
        ) : (
          <>
            <div className="task-title">{task.title}</div>
            <div className="task-description">{task.description}</div>

            {task.createdAt && (
              <div className="task-date">
                📅 تم الإنشاء: {formatDate(task.createdAt)}
              </div>
            )}

            <div className="task-actions">
              <IconButton onClick={handleToggleComplete} color="success">
                <CheckCircleIcon />
              </IconButton>
              <IconButton onClick={() => setIsEditing(true)} color="primary">
                <EditIcon />
              </IconButton>
              <IconButton onClick={handleDelete} color="error">
                <DeleteIcon />
              </IconButton>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
};

export default TaskCard;