import React from 'react';
import { useSelector } from 'react-redux';
import TaskCard from '../components/TaskCard';

const CompletedTasks = () => {
  const tasks = useSelector((state) =>
    state.tasks.tasks.filter((task) => task.completed)
  );

  return (
    <div>
      <h2>المهام المنجزة</h2>
      {tasks.length === 0 ? (
        <p>لا توجد مهام منجزة بعد.</p>
      ) : (
        tasks.map((task) => <TaskCard key={task.id} task={task} />)
      )}
    </div>
  );
};

export default CompletedTasks;