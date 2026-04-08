import React from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <div className='flex items-center justify-between bg-green-800 p-4 '>
        <Link className='text-white hover:text-gray-300' to='/'>Home</Link>
        <Link className='text-white hover:text-gray-300' to='/spare-parts'>Spare Parts</Link>
        <Link className='text-white hover:text-gray-300' to='/contact'>Contact</Link>
        <Link className='text-white hover:text-gray-300' to='/login'>Login</Link>
    </div>
  )
}
