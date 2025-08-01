import { createSlice } from '@reduxjs/toolkit';


const loadFromLocalStorage = () => {
  try {
    const data = localStorage.getItem('tasks');
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('فشل تحميل المهام من localStorage:', error);
    return [];
  }
};


const saveToLocalStorage = (tasks) => {
  try {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  } catch (error) {
    console.error('خطأ أثناء حفظ المهام في localStorage:', error);
  }
};

const tasksSlice = createSlice({
  name: 'tasks',
  initialState: loadFromLocalStorage(),
  reducers: {
    addTask: (state, action) => {
      const newTask = {
        ...action.payload,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      state.push(newTask);
      saveToLocalStorage(state); 
    },

    removeTask: (state, action) => {
      const updatedState = state.filter(task => task.id !== action.payload);
      saveToLocalStorage(updatedState); 
      return updatedState; 
    },

    toggleComplete: (state, action) => {
      const task = state.find(task => task.id === action.payload);
      if (task) {
        task.completed = !task.completed;
        saveToLocalStorage(state); 
      }
    },

    editTask: (state, action) => {
      const { id, newTitle, newDescription } = action.payload;
      const task = state.find(task => task.id === id);
      if (task) {
        task.title = newTitle;
        task.description = newDescription;
        saveToLocalStorage(state); 
      }
    },
  }
});

export const { addTask, removeTask, toggleComplete, editTask } = tasksSlice.actions;
export default tasksSlice.reducer;