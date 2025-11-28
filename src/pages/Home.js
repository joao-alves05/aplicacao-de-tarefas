import React from 'react';
import { useTasks } from '../context/TaskContext';
import TaskItem from '../components/TaskItem';

const Home = () => {
  const { tasks, removeTask, toggleTaskCompletion, editTaskTitle } = useTasks();

  return (
    <div>
      <h3>Lista de Tarefas Pendentes ({tasks.filter(t => !t.completed).length})</h3>
      {tasks.length === 0 ? (
        <p style={{ fontStyle: 'italic', color: '#666' }}>Nenhuma tarefa registrada. Adicione uma para começar!</p>
      ) : (
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              onRemove={removeTask}
              onToggle={toggleTaskCompletion}
              onEdit={editTaskTitle}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default Home;