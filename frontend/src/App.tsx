import { BrowserRouter, Route, Routes } from 'react-router'
import './app.css';
import HomePage from './home/HomePage';
import JobPostPage from './post/JobPostPage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<HomePage/>}/>
        <Route path='/:role' element={<JobPostPage/>}/>
      </Routes>
    </BrowserRouter>
  )
}

export default App
