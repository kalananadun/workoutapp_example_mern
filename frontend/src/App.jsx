import React from 'react'
import {BrowserRouter,Routes,Route} from "react-router"
// components
import NavBar from './components/NavBar'
// pages 
import Home from './pages/Home'
const App = () => {
  return (
    <div className='app'>
      <BrowserRouter>
      <NavBar></NavBar>
        <div className="pages">
          <Routes>
          <Route path='/' element={<Home/>}> </Route>
        </Routes>
        </div>
      </BrowserRouter>
    </div>
  )
}

export default App