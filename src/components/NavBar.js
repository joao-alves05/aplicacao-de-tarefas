import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav style={{ marginBottom: '20px', display: 'flex', gap: '20px', borderBottom: '2px solid #eee', paddingBottom: '10px' }}>
      <Link to="/" style={{ textDecoration: 'none', color: '#007bff', fontWeight: 'bold' }}>
         Lista de Tarefas
      </Link>
      <Link to="/add-task" style={{ textDecoration: 'none', color: '#28a745', fontWeight: 'bold' }}>
        + Adicionar Nova
      </Link>
    </nav>
  );
};

export default Navbar;