import React, { useState } from "react";

const Login = () => {
    const [DataOutput , setInputData] = useState("It is input Data")

    const [showText , setShowText] = useState('')

    const handelSubmit =()=>{

        setShowText(DataOutput)
        
    }
  return (
    <>
      <div className=" w-full h-screen flex justify-center items-center bg-gray-100 ">
        <div className="w-[500px] shadow-lg bg-[#ffffff] rounded-2xl p-5 ">
          <h1 className="font-poppins text-4xl font-semibold mb-4 ">
            Login Input
          </h1>
          {/* login input box */}
          <div className="w-full border rounded-2xl py-3 px-2 ">
            <input
              type="text"
              onChange={((e)=>(setInputData(e.target.value)))}
              placeholder="Enter your password"
              className="w-full focus:outline-none"
            />
          </div>
          {/* button */}
          <button onClick={handelSubmit} className="w-[200px] h-[50px] font-poppins font-semibold text-xl rounded-2xl text-[#ffffff] bg-[#92b8f1] mt-5 ">
            Login
          </button>
          <div className=" mt-5">
            <p className="font-poppins font-normal text-lg ">ShowText: {showText}</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
