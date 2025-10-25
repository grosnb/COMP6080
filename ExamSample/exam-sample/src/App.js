import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './Dashboard';
import Blanko from './Blanko';
import Slido from './Slido';
import Tetro from './Tetro';

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Dashboard />} />
        <Route path='/blanko' element={<Blanko />} />
        <Route path='/slido' element={<Slido />} />
        <Route path='/tetro' element={<Tetro />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
