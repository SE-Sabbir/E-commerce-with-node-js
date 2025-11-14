import axios from "axios";
import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { RiArrowDownWideFill } from "react-icons/ri";
import { Slide, toast } from 'react-toastify';


const ForgotResendOtp = () => {
  const [inputData, setInputData] = useState({
    email: "",
  });

  const [inputError, setInputError] = useState({
    resendotpError: "border-gray-300",
  });
  const navigate = useNavigate()
  const handelSubmit = () => {
    if (!inputData.email) {
      setInputError((prev) => ({ ...prev, resendotpError: "border-red-500" }));
    }
    axios.post('http://localhost:8000/auth/resendotp' , inputData)
    .then((res)=>{
        navigate('/forgototpverification')

        toast.success(res.data, {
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
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
        {/* Title */}
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Email Verification
        </h2>
        <p className="text-gray-600 text-center mt-2 text-sm">
          Enter your email for OTP code.
        </p>

        {/* Email */}
        <div className="flex justify-between mt-8 mb-6 ">
          <input
            type="email"
            placeholder="example@gmail.com"
            onChange={(e) => {
              setInputData((prev) => ({ ...prev, email: e.target.value }));
              setInputError((prev) => ({
                ...prev,
                resendotpError: "border-gray-300",
              }));
            }}
            className={`w-full h-12 px-3 text-lg font-normal border ${inputError.resendotpError} rounded-lg
             outline-none`}
          />
        </div>

        {/* Verify Button */}
        <button
          type="button"
          onClick={handelSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-2 rounded-lg font-semibold"
        >
          Send OTP
        </button>
        <span className="flex flex-col items-center mt-2 ">
            <RiArrowDownWideFill/>
            <a href="/login" className="flex justify-center hover:underline cursor-pointer" > Back to Login</a>
        </span>
      </div>
    </div>
  );
};

export default ForgotResendOtp;
