import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import TaskInput from './components/TaskInput';
import TaskCard from './components/TaskCard';
import TaskSearch from './components/TaskSearch';
import { ToastContainer } from 'react-toastify';
import { Grid } from '@mui/material';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const tasks = useSelector((state) => state.tasks);

  const filteredTasks = tasks.filter((task) =>
    task.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    task.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <BrowserRouter>
      <div className="app-container">
        <Topbar />
        <div className="main-layout">
          <Sidebar />
          <main className="main-content">
            <TaskInput />
            <TaskSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <ToastContainer position="top-right" autoClose={2000} />
            <Routes>
              <Route
                path="/"
                element={
                  <Grid container spacing={2}>
                    {filteredTasks.map((task) => (
                      <Grid item xs={12} sm={6} md={4} key={task.id}>
                        <TaskCard task={task} />
                      </Grid>
                    ))}
                  </Grid>
                }
              />
              <Route
                path="/completed"
                element={
                  <Grid container spacing={2}>
                    {filteredTasks
                      .filter((task) => task.completed)
                      .map((task) => (
                        <Grid item xs={12} sm={6} md={4} key={task.id}>
                          <TaskCard task={task} />
                        </Grid>
                      ))}
                  </Grid>
                }
              />
              <Route
                path="/incomplete"
                element={
                  <Grid container spacing={2}>
                    {filteredTasks
                      .filter((task) => !task.completed)
                      .map((task) => (
                        <Grid item xs={12} sm={6} md={4} key={task.id}>
                          <TaskCard task={task} />
                        </Grid>
                      ))}
                  </Grid>
                }
              />
            </Routes>
          </main>
        </div>
      </div>
    </BrowserRouter>
  );
};

export default App;