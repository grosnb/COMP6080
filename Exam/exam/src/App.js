import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard';
import OperationsGame from './OperationsGame';
import MemoryGame from './MemoryGame';
import SpaceGame from './SpaceGame';
import { Navigate } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Navigate to='/home' />} />
        <Route path='/home' element={<Dashboard />} />
        <Route path='/operations' element={<OperationsGame />} />
        <Route path='/memory' element={<MemoryGame />} />
        <Route path='/space' element={<SpaceGame />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
