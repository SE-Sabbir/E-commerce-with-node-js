import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import { Slide, toast } from "react-toastify";


const Register = () => {
  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    phone: "",
    password: "",
    address: "",
  });

  const [formError, setFormError] = useState({
    userNameError: "border-gray-300",
    emailError: "border-gray-300 ",
    phoneError: "border-gray-300 ",
    passwordError: "border-gray-300 ",
    addressError: "border-gray-300 ",
  });
  
  const navigate = useNavigate()
  const handelSubmit = (e) => {
    e.preventDefault();
    if (!formData.userName) {
      setFormError((prev) => ({ ...prev, userNameError: "border-red-500" }));
    }
    if (!formData.email) {
      setFormError((prev) => ({ ...prev, emailError: "border-red-500" }));
    }
    if (!formData.phone) {
      setFormError((prev) => ({ ...prev, phoneError: "border-red-500" }));
    }
    if (!formData.address) {
      setFormError((prev) => ({ ...prev, addressError: "border-red-500" }));
    }
    if (!formData.password) {
      return setFormError((prev) => ({
        ...prev,
        passwordError: "border-red-500",
      }));
    }
    // ------------send data to backend----------
    axios
      .post("http://localhost:8000/auth/register", formData)
      .then((res) => {
        console.log(res.data);
        navigate('/OtpVerification')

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
      .catch((err) => {
        console.log(err.response.data);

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
      });
      
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">
        <h2 className="font-poppins text-2xl font-semibold text-center mb-6 text-gray-800">
          Create an Account
        </h2>

        <form onSubmit={handelSubmit} className="space-y-5">
          {/* Username */}
          <div>
            <label className="block font-poppins text-gray-600 font-medium mb-1">
              Username
            </label>
            <input
              type="text"
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, userName: e.target.value }));
                setFormError((prev) => ({
                  ...prev,
                  userNameError: "border-gray-300",
                }));
              }}
              placeholder="Enter your username"
              className={`w-full px-4 py-2 rounded-lg border ${formError.userNameError} focus:ring-1 focus:ring-blue-500 outline-none`}
            />
          </div>

          {/* Email */}
          <div>
            <label className="block font-poppins text-gray-600 font-medium mb-1">
              Email Address
            </label>
            <input
              type="email"
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, email: e.target.value }));
                setFormError((prev) => ({
                  ...prev,
                  emailError: "border-gray-300",
                }));
              }}
              placeholder="Enter your email"
              className={`w-full px-4 py-2 rounded-lg border ${formError.emailError} focus:ring-1 focus:ring-blue-500 outline-none`}
            />
          </div>

          {/* Phone */}
          <div>
            <label className="block font-poppins text-gray-600 font-medium mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, phone: e.target.value }));
                setFormError((prev) => ({
                  ...prev,
                  phoneError: "border-gray-300",
                }));
              }}
              placeholder="Enter your phone number"
              className={`w-full px-4 py-2 rounded-lg border ${formError.phoneError} focus:ring-1 focus:ring-blue-500 outline-none`}
            />
          </div>
          {/* Address */}
          <div>
            <label className="block font-poppins text-gray-600 font-medium mb-1">
              Address
            </label>
            <input
              type="text"
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, address: e.target.value }));
                setFormError((prev) => ({
                  ...prev,
                  addressError: "border-gray-300",
                }));
              }}
              placeholder="Enter your address"
              className={`w-full px-4 py-2 rounded-lg border ${formError.addressError} focus:ring-1 focus:ring-blue-500 outline-none`}
            />
          </div>

          {/* Password */}
          <div>
            <label className="block font-poppins text-gray-600 font-medium mb-1">
              Password
            </label>
            <input
              type="password"
              onChange={(e) => {
                setFormData((prev) => ({ ...prev, password: e.target.value }));
                setFormError((prev) => ({
                  ...prev,
                  passwordError: "border-gray-300",
                }));
              }}
              placeholder="Enter password"
              className={`w-full px-4 py-2 rounded-lg border ${formError.passwordError} focus:ring-1 focus:ring-blue-500 outline-none`}
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-500 font-poppins text-white py-2 rounded-lg font-semibold"
          >
            Register
          </button>
        </form>

        <p className="font-poppins text-center text-gray-600 text-sm mt-4">
          Already have an account?{" "}
          <a href="/login" className="text-blue-600 font-semibold hover:underline cursor-pointer">
            Login
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;
