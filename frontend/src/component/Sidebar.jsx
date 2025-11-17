import React, { useState } from 'react'
import { IoIosArrowForward } from "react-icons/io";
import { IoIosArrowDown } from "react-icons/io";
import { FaRegUser } from "react-icons/fa";
import { RxDashboard } from "react-icons/rx";
import { VscCircleSmall } from "react-icons/vsc";
import { CgUserList } from "react-icons/cg";
import { Link } from 'react-router';



const Sidebar = () => {

    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  return (

    <div className="flex h-screen">
      {/* Sidebar */}
      <aside className="w-60 h-screen bg-white border-r border-gray-200 fixed p-5">
        <h2 className="text-lg font-semibold mb-6">SABBIR E-Commerce</h2>

        {/* Dashboard Menu */}
        <div className="mb-2">
          <Link to="/" className=" flex items-center gap-2 py-2 px-3 rounded font-medium  hover:bg-[#32CD32] cursor-pointer">
            <RxDashboard/>Dashboard
          </Link>
        </div>

        {/* User Profile with Dropdown */}
        <div className="mb-2">
          <div
            className="py-2 px-3 rounded hover:bg-[#32CD32] cursor-pointer font-medium flex justify-between items-center"
            onClick={toggleDropdown}
          >
            <span className='flex items-center gap-2'><FaRegUser/>User Profile</span>
            <span>{isDropdownOpen ? <IoIosArrowDown/> : <IoIosArrowForward/>}</span>
          </div>

          {isDropdownOpen && (
            <div className="mt-1 ml-5 ">
              <Link to="profilesetting" className="flex items-center py-2 px-3 rounded hover:bg-[#32CD32] cursor-pointer font-medium text-sm text-[#1f1e1e]">
                <VscCircleSmall/>Profile Settings
              </Link>
              <div className="flex items-center py-2 px-3 rounded hover:bg-[#32CD32] cursor-pointer font-medium text-sm text-[#1f1e1e]">
                <VscCircleSmall/>Change Password
              </div>
              <div className="flex items-center py-2 px-3 rounded hover:bg-[#32CD32] cursor-pointer font-medium text-sm text-[#1f1e1e]">
                <VscCircleSmall/>Logout
              </div>
            </div>
          )}
        </div>

                {/* Staff and Admin list */}
        <div className="mb-2">
          <Link to="/admin-staff-list" className=" flex items-center gap-2 py-2 px-3 rounded font-medium hover:bg-[#32CD32] cursor-pointer">
            <CgUserList className='text-xl'/>Admin & Staff List
          </Link>
        </div>
      </aside>
    </div>
  )
}

export default Sidebar