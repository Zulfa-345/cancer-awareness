// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Navigation from './Components/Navbar'
import Home from './Pages/homepage'
import About from './Pages/About'
import Contact from './Pages/Contact'

function App(){
  return ( 
      <div>
        <Navigation/>
        <Routes>
           <Route path='/' element={<Home/>}/>
           <Route path='/About' element={<About/>}/>
           <Route path="/Contact" element={<Contact/>}/>
        </Routes>
    </div>
  )
}

export default App
