import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import Cookies from 'js-cookie'
import { Slide, toast } from "react-toastify";
import { RiLockPasswordFill } from "react-icons/ri";


const ForgotPassword = () => {
    const [formData , setFormData] = useState({
    newpassword: "",
    confirmpassword: ""
  })

  const [formError , setFormError] = useState({
    newpasswordError: "border-gray-300 ",
    confirmpasswordError: "border-gray-300 "
  })

  const navigate = useNavigate()
    const handelSubmit =(e)=>{
      e.preventDefault();
      if(!formData.newpassword) {
        setFormError((prev)=>({...prev , newpasswordError:"border-red-500"}))
      }
      if(!formData.confirmpassword) {
        setFormError((prev)=>({...prev , confirmpasswordError:"border-red-500"}))
      }

    // ---------------send Data to backend-----------------
    axios.post('http://localhost:8000/auth/resetpassword' , formData)
    .then((res)=>{
      console.log(res)
      navigate('/login')

      Cookies.set('token' , res.data.accessToken )

       toast.success('Login Successful', {
        position: "top-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
        transition: Slide,
        });
    })
    .catch((err)=>{
      console.log(err.response.data)

      toast.error(err.response.data, {
      position: "top-center",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Slide,
      });
    })
    }
  return (
    <div className="w-full h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
        <h2 className="flex flex-col items-center font-poppins text-2xl font-semibold text-center mb-6 text-gray-800">
        <RiLockPasswordFill className=" text-5xl mb-3"/>
        Password Reset
        </h2>

        <form onSubmit={handelSubmit} className="space-y-5">

          {/*New Password */}
          <div>
            <label className="block font-poppins text-gray-600 font-medium mb-1">
              New password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              onChange={(e)=>{
                setFormData((prev)=>({...prev , newpassword:e.target.value}));
                setFormError((prev)=>({...prev , newpasswordError:"border-gray-300"}))
              }}
              className={`w-full px-4 py-2 rounded-lg border ${formError.newpasswordError} focus:ring-1 focus:ring-blue-500 outline-none`}
            />
          </div>
          {/*Re-enter password */}
          <div>
            <label className="block font-poppins text-gray-600 font-medium mb-1">
              Confirm new password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              onChange={(e)=>{
                setFormData((prev)=>({...prev , confirmpassword:e.target.value}));
                setFormError((prev)=>({...prev , confirmpasswordError:"border-gray-300"}))
              }}
              className={`w-full px-4 py-2 rounded-lg border ${formError.confirmpasswordError} focus:ring-1 focus:ring-blue-500 outline-none`}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 font-poppins text-white py-2 rounded-lg font-semibold"
          >
            Reset Password
          </button>
        </form>
      </div>
    </div>
  )
}

export default ForgotPassword