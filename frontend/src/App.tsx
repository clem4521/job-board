import { BrowserRouter, Route, Routes } from 'react-router'
import './app.css';
import HomePage from './home/HomePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
