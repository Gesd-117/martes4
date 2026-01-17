import React from 'react'
import Header from './components/Header'
import Home from './pages/Home'
import Footer from './components/Footer'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Tienda from './pages/Tienda'

const App = () => {
  return (
    <BrowserRouter>
    <div className='app'>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>}/> 
      <Route path='/home' element={<Home />} />     
      <Route path='/tienda' element={<Tienda />} />     
    </Routes>
    <Footer/>
    </div>
    </BrowserRouter>
  )
}

export default App