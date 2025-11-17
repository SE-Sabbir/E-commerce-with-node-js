import React from 'react'
import './App.css'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router'
import LayoutOne from './Layouts/LayoutOne'
import Home from './pages/Home'
import Register from './pages/Register'
import OtpVerification from './pages/OtpVerification'
import Login from './pages/Login'
import ResendOtp from './pages/ResendOtp'
import ProfileSetting from './pages/ProfileSetting'
import ForgotResendOtp from './pages/ForgotResendOtp'
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ForgotPassword from './pages/ForgotPassword'
import ForgotOtpVerification from './pages/ForgotOtpVerification'
import AdminStaffList from './pages/AdminStaffList'


const App = () => {
  const myRoute = createBrowserRouter(createRoutesFromElements(
  <Route>
    <Route path='/' element={<LayoutOne/>}>
    <Route index element={<Home/>}/>
    <Route path='profilesetting' element={<ProfileSetting/>}/>
    <Route path='admin-staff-list' element={<AdminStaffList/>}/>
    </Route>
    <Route path='/register' element={<Register/>}/>
    <Route path='/otpverification' element={<OtpVerification/>}/>
    <Route path='/resendotp' element={<ResendOtp/>}/>
    <Route path='/login' element={<Login/>}/>
    <Route path='/forgotresendotp' element={<ForgotResendOtp/>}/>
    <Route path='/forgototpverification' element={<ForgotOtpVerification/>}/>
    <Route path='/forgotpassword' element={<ForgotPassword/>}/>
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