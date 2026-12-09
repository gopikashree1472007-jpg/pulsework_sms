import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="w-58 h-100 bg-gray-200 p-5m flex flex-col">
      <h2 className="font-bold">Menu</h2>
      <Link  to="/" className="mt-3">Dashboard</Link>
      <Link  to="/about" className="mt-3">about</Link>
      <Link  to="/Students" className="mt-3">Students</Link>
      <Link  to="/Settings" className="mt-3">Settings</Link>
      <Link  to="/crash" className="mt-3">Crash test</Link>
      <Link  to="/ai" className="mt-3">AI Chatbot</Link>
    </div>
  )
}

export default Sidebar