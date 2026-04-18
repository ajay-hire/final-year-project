import React from 'react'
import Navbar from './components/Navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Doctors from './pages/Doctors'
import Login from './pages/Login'
import About from './pages/About'
import Contact from './pages/Contact'
import Appointment from './pages/Appointment'
import MyAppointments from './pages/MyAppointments'
import MyProfile from './pages/MyProfile'
import Footer from './components/Footer'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Verify from './pages/Verify'
import VideoCall from './pages/VideoCall'
import ScrollToTop from './components/ScrollToTop'

const App = () => {
  return (
    <div className='min-h-screen overflow-x-hidden px-3 pb-8 sm:px-6 lg:px-8'>
      <ToastContainer />
      <ScrollToTop />
      <div className='mx-auto w-full max-w-[1360px]'>
        <Navbar />
        <main className='pt-6'>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/doctors' element={<Doctors />} />
            <Route path='/doctors/:speciality' element={<Doctors />} />
            <Route path='/login' element={<Login />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='/appointment/:docId' element={<Appointment />} />
            <Route path='/my-appointments' element={<MyAppointments />} />
            <Route path='/my-profile' element={<MyProfile />} />
            <Route path='/verify' element={<Verify />} />
            <Route path='/video-call/:appointmentId' element={<VideoCall />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
