import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import Cookies from 'js-cookie'
import { Slide, toast } from "react-toastify";
const Login = () => {

  const [formData , setFormData] = useState({
    email: "",
    password: ""
  })

  const [formError , setFormError] = useState({
    emailError: "border-gray-300 ",
    passwordError: "border-gray-300 "
  })

  const navigate = useNavigate()
    const handelSubmit =(e)=>{
      e.preventDefault();
      if(!formData.email) {
        setFormError((prev)=>({...prev , emailError:"border-red-500"}))
      }
      if(!formData.password) {
        setFormError((prev)=>({...prev , passwordError:"border-red-500"}))
      }

    // ---------------send Data to backend-----------------
    axios.post('http://localhost:8000/auth/login' , formData)
    .then((res)=>{
      console.log(res)
      navigate('/')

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
    <>
      <div className="w-full h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
        <h2 className="font-poppins text-2xl font-semibold text-center mb-6 text-gray-800">
          Login Here
        </h2>

        <form onSubmit={handelSubmit} className="space-y-5">
          {/* Email */}
          <div>
            <label className="block font-poppins text-gray-600 font-medium mb-1">
              Email Address
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              onChange={(e)=>{
                setFormData((prev)=>({...prev , email:e.target.value}));
                setFormError((prev)=>({...prev , emailError:"border-gray-300"}))
              }}
              className={`w-full px-4 py-2 rounded-lg border ${formError.emailError} focus:ring-1 focus:ring-blue-500 outline-none`}
            />
          </div>
          {/* Password */}
          <div>
            <label className="block font-poppins text-gray-600 font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter password"
              onChange={(e)=>{
                setFormData((prev)=>({...prev , password:e.target.value}));
                setFormError((prev)=>({...prev , passwordError:"border-gray-300"}))
              }}
              className={`w-full px-4 py-2 rounded-lg border ${formError.passwordError} focus:ring-1 focus:ring-blue-500 outline-none`}
            />
            <a href="/forgotresendotp" className="flex justify-end text-blue-700 font-normal hover:underline cursor-pointer" >Forgot password</a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 font-poppins text-white py-2 rounded-lg font-semibold"
          >
            Login
          </button>
        </form>

        <p className="font-poppins text-center text-gray-600 text-sm mt-4">
          Didn't have any account?{" "}
          <a href="/register" className="text-blue-600 font-semibold hover:underline cursor-pointer">
            Register
          </a>
        </p>
      </div>
    </div>
    </>
  );
};

export default Login;
