import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './index.css'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Contant from './pages/Contant'
import Register from './pages/Register'
import Login from './pages/Login'


function App() {


  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path='/services' element={ < Services/>} />
          <Route path='/contant' element={<Contant/>}/>
          <Route path='/register' element={<Register/>}/>
          <Route path='/login' element={<Login />}/>

        </Routes>
        <Footer />
      </BrowserRouter>


    </>
  )
}

export default App
