import React from 'react'
import './App.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import LayoutOne from './Layouts/LayoutOne'
import Home from './pages/Home'
import Register from './pages/Register'
import { ToastContainer } from 'react-toastify'
import OtpVerification from './pages/OtpVerification'
import Login from './pages/Login'
import ResendOtp from './pages/ResendOtp'
import ProfileSetting from './pages/ProfileSetting'

const App = () => {
  const myRoute = createBrowserRouter(createRoutesFromElements(
  <Route>
    <Route path='/' element={<LayoutOne/>}>
    <Route index element={<Home/>}/>
    </Route>
    <Route path='/register' element={<Register/>}/>
    <Route path='/otpverification' element={<OtpVerification/>}/>
    <Route path='/resendotp' element={<ResendOtp/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/profilesetting' element={<ProfileSetting/>}/>
  </Route>
  ))
  return (
    <>
    <ToastContainer />
    <RouterProvider router={myRoute}/>
    </>
  )
}

export default App