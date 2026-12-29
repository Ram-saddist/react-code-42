import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Patients from './Patients'
import Navbar from './Navbar'
import AddDoctor from './AddDoctor'
import Home from './Home'
import Login from './Login'
export default function App() {
  return (
    <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/add-doctor" element={<AddDoctor/>}/>
        <Route path="/patients" element={<Patients/>}/>
      </Routes>
    </BrowserRouter>
  )
}
