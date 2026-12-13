import { BrowserRouter, Route, Routes } from 'react-router'
import './app.css';
import HomePage from './home/HomePage';
import JobPostPage from './post/JobPostPage';
import RegisterPage from './auth/RegisterPage';
import LoginPage from './auth/LoginPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/:id' element={<JobPostPage/>}/>
        <Route path='/auth/register' element={<RegisterPage/>}/>
        <Route path='/auth/login' element={<LoginPage/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
