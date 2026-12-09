import React from 'react'
import Navbar from './components/navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import Login from './pages/Login'
import Counter from './components/Counter'
import UserInput from './components/UserInput'
import { Routes } from 'react-router-dom'
import { Route } from 'react-router-dom'
import About from './components/About'
import Settings from './components/Settings'
import Students from './components/Students'
import Crash from './pages/Crash'
import ErrorBoundary from './components/ErrorBoundary'
import Register from './pages/Register'
import AIChatbot from './components/aiChatBot'
const App=() =>{
  return(
    <>
    <Navbar/>
    <div className="flex">
      <Sidebar/>
      <Routes>
        <Route path="/" element={<DashBoard/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/Settings" element={<Settings/>}/>
        <Route path="/Students" element={<Students/>}/>
        <Route path="/crash" element={<Crash/>}/>
        <Route path="/login" element={<Login/>} />
        <Route path="/register" element={<Register/>} />
        <Route path="/ai" element={<AIChatbot/>} />
      </Routes>           
      {/* <Counter/> */}
    </div>
    <Footer/>
    {/* <Login/> */}
    {/* <UserInput/> */}
    </>
  )
}
export default App