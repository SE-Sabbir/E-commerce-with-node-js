import React, { useState } from 'react'

const TopNavbar = () => {
    const [openMenu, setOpenMenu] = useState(false);
  return (
    <nav className="w-full h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 sticky top-0 z-30">
      
      {/* Page Title */}
      <h1 className="text-lg font-semibold text-gray-900">
        Profile Settings
      </h1>

      {/* Search Bar */}
      <div className="flex-1 flex justify-center">
        <div className="w-72 relative">
          <input
            type="text"
            placeholder="Search here..."
            className="w-full h-10 bg-gray-100 border border-gray-300 text-sm text-gray-700 rounded-md pl-9 pr-3 focus:outline-none focus:border-gray-400"
          />
          <span className="absolute left-3 top-2.5 text-gray-400 text-sm">
            🔍
          </span>
        </div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">

        {/* Notification Button */}
        <button className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 transition">
          🔔
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setOpenMenu(!openMenu)}
            className="flex items-center gap-2 pr-2 pl-1 h-9 rounded-md hover:bg-gray-100 transition"
          >
            <img
              src="https://res.cloudinary.com/dxr5inpsy/image/upload/v1762429229/profile_img.png" // temporary avatar
              alt="avatar"
              className="w-8 h-8 rounded-full border border-gray-200"
            />
            <span className="text-sm font-medium text-gray-900">John Doe</span>
            <span className="text-xs">{openMenu ? "▲" : "▼"}</span>
          </button>

          {/* Dropdown Menu */}
          {openMenu && (
            <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-md border border-gray-100 py-2">
              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                My Profile
              </button>
              <button className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
                Settings
              </button>
              <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-50">
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  )
}

export default TopNavbar