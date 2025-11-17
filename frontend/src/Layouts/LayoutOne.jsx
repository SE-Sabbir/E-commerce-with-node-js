import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router";
import Sidebar from "../component/Sidebar";
import Cookies from "js-cookie";
import TopNavbar from "../component/TopNavbar";
import ProfileSetting from "../pages/ProfileSetting";
const LayoutOne = () => {
  const token = Cookies.get("token");
  const navigate = useNavigate();
  console.log(token);

  useEffect(() => {
    if (!token) {
      navigate("/login");
    }
  }, []);
  return (
    <div className="flex">
      {/* Sidebar always visible */}
      <Sidebar />

      {/* Right side content */}
      <div className="w-full ml-60">
        {/* Top Navbar always visible */}
        <TopNavbar />

        {/* Dynamic page content */}
        <div className="mt-10 p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default LayoutOne;
