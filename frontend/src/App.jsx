import './App.css'
import {motion} from 'framer-motion'
import AuthForm from './components/AuthForm';
import MainPage from './pages/MainPage';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MemberPage from './pages/memberPage';
import Dashboard from './pages/DashBoard';

function App() {


  return (
    <>

    <Router>
      <Routes>
        <Route path='/' element={<AuthForm/>}/>
        <Route path="/Homepage" element={<MainPage />} />
        <Route path="/Details" element={<MemberPage />} />
        <Route path="/Dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  </>
  )
}

export default App
