import React from 'react'
import './App.css'
import {BrowserRouter, Router, Link, Routes, Route} from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import Home from './components/Home'
import Products from './components/Products'
import Service from './components/Service'
import Feedback from './components/Feedback'
import Settings from './components/Settings'

function App() {

  return (
    <BrowserRouter>
        <nav>
          <div className='bg-yellow-400 m-10 p-4 text-lg rounded-xl'>
            <div className='flex justify-center space-x-10 text-gray-800'>
              <Link to='/' className='text-gray-800 no-underline'>
                <i class="bi bi-house-door-fill text-black"></i>Home
              </Link>

              <Link to='/products' className='text-gray-800 no-underline'>
                <i class="bi bi-bag-fill text-black"></i>Products
              </Link>

              <Link to='/service' className='text-gray-800 no-underline'>
                <i class="bi bi-tools text-black"></i>Service
              </Link>

              <Link to='/feedback' className='text-gray-800 no-underline'>
                <i class="bi bi-pen-fill text-black"></i>Feedback
              </Link>

              <Link to='/settings' className='text-gray-800 no-underline'>
                <i class="bi bi-gear-fill text-black"></i>Setting
              </Link>
            </div>
          </div>
        </nav>

        <Routes>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/products" element={<Products/>}></Route>
          <Route path="/service" element={<Service/>}></Route>
          <Route path="/feedback" element={<Feedback/>}></Route>
          <Route path="/settings" element={<Settings/>}></Route>
        </Routes>
  </BrowserRouter>
  )
}

export default App
