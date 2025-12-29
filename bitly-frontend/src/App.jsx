import { BrowserRouter, Route, Routes } from "react-router-dom"
import LandingPage from "./components/LandingPage"
import About from "./components/About"
import Navbar from "./widgets/Navbar"
import Register from "./components/Register"
import { Toaster } from "react-hot-toast"
import Login from "./components/Login"
import DashboardLayout from "./components/Dashboard/DashboardLayout"


function App() {
  

  return (
    <>
      <BrowserRouter>
      <Toaster />
      <div className='fixed inset-0 h-[1200px] bg-landing bg-no-repeat b-center bg-cover -z-10'>
      
      </div>
      <Navbar />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<DashboardLayout />} />
        </Routes>
      </BrowserRouter>
    </>
      
  )
}

export default App
