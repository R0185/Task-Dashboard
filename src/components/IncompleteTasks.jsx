import React from 'react';
import { useSelector } from 'react-redux';
import TaskCard from '../components/TaskCard';

const IncompleteTasks = () => {
  const tasks = useSelector((state) =>
    state.tasks.tasks.filter((task) => !task.completed)
  );

  return (
    <div>
      <h2>المهام غير المنجزة</h2>
      {tasks.length === 0 ? (
        <p>لا توجد مهام غير منجزة.</p>
      ) : (
        tasks.map((task) => <TaskCard key={task.id} task={task} />)
      )}
    </div>
  );
};

export default IncompleteTasks;