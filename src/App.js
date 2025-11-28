import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import AddTask from './pages/AddTask';
import { TaskProvider } from './context/TaskContext';
import Navbar from './components/Navbar';

const App = () => {
  return (
    <Router>
      <TaskProvider>
        <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto', fontFamily: 'Arial, sans-serif' }}>
          <h1 style={{ textAlign: 'center', color: '#333' }}>📋 Gerenciador de Tarefas React</h1>
          <Navbar />
          <hr style={{ borderColor: '#ddd' }}/>
          
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/add-task" element={<AddTask />} />
          </Routes>
        </div>
      </TaskProvider>
    </Router>
  );
};

export default App;