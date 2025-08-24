import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import { Route, Router, Routes } from 'react-router-dom'
import Checkout from './pages/Checkout'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />    
      <Routes>
        <Route path='/checkout' Component={Checkout} />
      </Routes>    
    </>
  )
}

export default App
