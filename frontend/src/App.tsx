import { BrowserRouter, Route, Routes } from 'react-router'
import './app.css';
import HomePage from './home/HomePage';
import JobPostPage from './post/JobPostPage';
import RegisterPage from './auth/RegisterPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/:id' element={<JobPostPage/>}/>
        <Route path='/auth/register' element={<RegisterPage/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
