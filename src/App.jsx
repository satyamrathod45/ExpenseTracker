import Sidebar from './Component/Sidebar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import React from 'react'

function App() {
  return (
    <div className="flex h-screen">
      {/* Sidebar controls its own width */}
      <Sidebar />

      {/* Main content fills remaining space */}
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </div>
    </div>
  )
}

export default App
