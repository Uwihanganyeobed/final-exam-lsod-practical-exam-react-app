import React from 'react'
import { BrowserRouter ,Routes,Route} from 'react-router-dom'
import axios from 'axios'
import Home from './components/Home'
import Spare_parts from './components/Spare_parts'
import Contact from './components/Contact'
import Login from './components/Login'
import Navbar from './components/Navbar'

export default function App() {
  return (
    
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/spare-parts' element={<Spare_parts />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/login' element={<Login />} /> 
      </Routes>

      <div className='bg-cyan-900'>
        <p className='text-white'>Welcome to our app</p>
      </div>
    </BrowserRouter>
  )
}
