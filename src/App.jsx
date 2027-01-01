import React from 'react'
import Navbar from './Components/Navbar'
import First from './Components/First'
import Register from './Components/Register'
import Login from './Components/Login'
import Footer from './Components/Footer'

import { BrowserRouter,Routes,Route } from 'react-router-dom'

const App = () => {
  return (
    <BrowserRouter>

      <Navbar/>
      <Routes>
      <Route path='/' element={<First/>}/>
      <Route path='/register' element={<Register/>}/>
      <Route path='/login' element={<Login/>}/>
      </Routes>
      <Footer/>
    </BrowserRouter>
  
     
      
  )
}

export default App;