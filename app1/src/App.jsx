import React from 'react'
import Navpar from './components/Navpar/Navpar' 
import Home from './components/Home/Home'
import About from './components/About/About'
import Contact from './components/Contact/Contact'
import Cartitem from './components/CartItem/Cartitem'
import {Routes, Route} from 'react-router-dom'

import './App.css'

function App() {


  return (
    <>
      <div className="app-container">
      <Navpar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/Home' element={<Home/>} />
        <Route path='/cart' element={<Cartitem/>} />
        <Route path='/about' element={<About/>} />
        <Route path='/contact' element={<Contact/>} />
      </Routes>
      </div>
      
    </>
  )
}

export default App
