import React, { useState } from 'react';

const TaskItem = ({ task, onRemove, onToggle, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(task.title);

  const handleEditSave = () => {
    if (isEditing) {
      onEdit(task.id, newTitle);
    }
    setIsEditing(!isEditing); // Alterna o modo de edição/visualização
  };

  // Estilo condicional
  const itemStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '12px',
    margin: '8px 0',
    borderRadius: '4px',
    borderLeft: task.completed ? '5px solid #28a745' : '5px solid #ffc107',
    backgroundColor: task.completed ? '#f0fff0' : '#fff',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  };

  return (
    <li style={itemStyle}>
      {isEditing ? (
        <input
          type="text"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          style={{ flexGrow: 1, padding: '8px', marginRight: '10px' }}
        />
      ) : (
        <span
          style={{
            textDecoration: task.completed ? 'line-through' : 'none',
            flexGrow: 1,
            cursor: 'pointer',
            color: task.completed ? '#666' : '#333'
          }}
          onClick={() => onToggle(task.id)}
        >
          {task.title}
        </span>
      )}

      <div style={{ display: 'flex', gap: '5px' }}>
        <button onClick={handleEditSave} style={{ 
          padding: '8px 12px', 
          backgroundColor: isEditing ? '#007bff' : '#ffc107', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px', 
          cursor: 'pointer' 
        }}>
          {isEditing ? '💾 Salvar' : '✏️ Editar'}
        </button>
        <button onClick={() => onRemove(task.id)} style={{ 
          padding: '8px 12px', 
          backgroundColor: '#dc3545', 
          color: 'white', 
          border: 'none', 
          borderRadius: '4px', 
          cursor: 'pointer' 
        }}>
          Remover
        </button>
      </div>
    </li>
  );
};

export default TaskItem;