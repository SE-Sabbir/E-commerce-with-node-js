import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { Slide, toast } from "react-toastify";
import { RiArrowDownWideFill } from "react-icons/ri";

const ForgotOtpVerification = () => {

  const [inputData, setInputData] = useState({
    otp:""
  });
  
  const [inputError, setInputError] = useState({
    verifyotpError : "border-gray-300"
  });

  // -------Start Countdown Timer------
  const [timeLeft , setTimeLeft] = useState(10)
  const [canResend , setCanResend] = useState(false)


    useEffect(() => {
    if (timeLeft <= 0) {
      setCanResend(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  // Format time to MM:SS
  const formatTime = () => {
    const min = Math.floor(timeLeft / 60)
      .toString()
      .padStart(2, "0");
    const sec = (timeLeft % 60).toString().padStart(2, "0");
    return `${min}:${sec}`;
  };

// -----------Button ---------------
  const navigate = useNavigate()
  const handelSubmit = (e) => {
    e.preventDefault()
    if(!inputData.otp){
        setInputError((prev)=>({...prev , verifyotpError: "border-red-500"}))
    }
    // -------------data send to backend--------------
    axios.post('http://localhost:8000/auth/verifyotp' , inputData )
    .then((res)=>{
        console.log(res.data)
        navigate('/forgotpassword')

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

  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
        {/* Title */}
        <h2 className="text-2xl font-semibold text-center text-gray-800">
          Email Verification
        </h2>
        <p className="text-gray-600 text-center mt-2 text-sm">
          Enter the 6-digit code sent to your email.
        </p>

        {/* OTP Inputs */}
        <div className="flex justify-between mt-8 mb-6">
          <input
            type="text"
            onChange={(e) => {
              setInputData((prev) => ({ ...prev, otp: e.target.value }));
              setInputError((prev)=>({...prev , verifyotpError: "border-gray-300"}))
            }}
            className={`w-full h-12 text-center text-xl font-semibold border ${inputError.verifyotpError} rounded-lg
             outline-none`}
          />
        </div>

        {/* Verify Button */}
        <button
          type="button"
          onClick={handelSubmit}
          className="w-full bg-blue-600 hover:bg-blue-700 transition text-white py-2 rounded-lg font-semibold"
        >
          Verify Email
        </button>

        {/* Resend */}
        {canResend?
        <p className="text-center text-gray-600 text-sm mt-4 ">
          Didn’t receive the code?
            <a href={'/resendotp'} className="text-blue-600 font-semibold pl-2 hover:underline cursor-pointer">
            Resend
          </a>
        </p>
          :
        <p className="text-center text-gray-600 text-sm mt-4 ">
          Resend OTP in
          <span className="font-poppins font-semibold text-blue-600 pl-2 ">{formatTime()}</span>
        </p>
        }
      <span className="flex flex-col items-center mt-2 ">
          <RiArrowDownWideFill/>
         <a href="/login" className="flex justify-center hover:underline cursor-pointer" > Back to Login</a>
        </span>
      </div>
    </div>
  );
};

export default ForgotOtpVerification;
