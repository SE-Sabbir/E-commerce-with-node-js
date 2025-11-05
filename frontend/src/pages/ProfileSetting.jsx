import React from 'react'

const ProfileSetting = () => {
  return (
    <div className="pt-20 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-semibold text-gray-800">Profile Setting</h1>
        <p className="text-sm text-gray-500 mt-1">Manage your profile information</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left profile card */}
        <div className="bg-white rounded-xl shadow p-6">
          <div className="flex flex-col items-center text-center">
            <img src="https://via.placeholder.com/120" className="w-28 h-28 rounded-full mb-4" alt="avatar" />
            <h3 className="text-lg font-semibold">Esther Howard</h3>
            <p className="text-sm text-gray-500">Owner & Founder</p>
            <div className="mt-4 w-full">
              <button className="w-full py-2 rounded-lg bg-green-500 text-white font-medium hover:bg-green-600">Follow</button>
            </div>
          </div>

          <nav className="mt-6 space-y-2">
            <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50">Edit Profile</button>
            <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50">Account Settings</button>
            <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50">Change Password</button>
            <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50">Social Profile</button>
            <button className="w-full text-left px-4 py-2 rounded-lg hover:bg-gray-50">Notification</button>
          </nav>
        </div>

        {/* Right form area (spans 2 columns on lg) */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-2">Edit Profile</h2>
          <p className="text-sm text-gray-500 mb-6">Set up your personal information</p>

          <form className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1 text-sm">Name</label>
                <input className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:ring-1 focus:ring-green-500 outline-none" placeholder="Enter your name" />
              </div>
              <div>
                <label className="block text-gray-600 mb-1 text-sm">Phone Number</label>
                <input className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:ring-1 focus:ring-green-500 outline-none" placeholder="+8801XXXXXXXXX" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1 text-sm">Email Address</label>
                <input className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:ring-1 focus:ring-green-500 outline-none" placeholder="hello@ekomart.com" />
              </div>
              <div>
                <label className="block text-gray-600 mb-1 text-sm">Company</label>
                <input className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:ring-1 focus:ring-green-500 outline-none" placeholder="Company name" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 mb-1 text-sm">City</label>
                <input className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:ring-1 focus:ring-green-500 outline-none" placeholder="City" />
              </div>
              <div>
                <label className="block text-gray-600 mb-1 text-sm">Country</label>
                <input className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:ring-1 focus:ring-green-500 outline-none" placeholder="Country" />
              </div>
            </div>

            <div>
              <label className="block text-gray-600 mb-1 text-sm">Postal Code</label>
              <input className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:ring-1 focus:ring-green-500 outline-none" placeholder="Postal code" />
            </div>

            <div>
              <label className="block text-gray-600 mb-1 text-sm">About Me</label>
              <textarea rows="4" className="w-full px-4 py-2 border rounded-lg border-gray-300 focus:ring-1 focus:ring-green-500 outline-none" placeholder="Describe yourself"></textarea>
            </div>

            <div className="flex gap-3">
              <button type="button" className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg">Update Profile</button>
              <button type="button" className="border border-gray-300 px-6 py-2 rounded-lg">Cancel</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ProfileSetting