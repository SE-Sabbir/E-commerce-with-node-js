import React from 'react'
import Sidebar from './Sidebar'
import ProfileSetting from './ProfileSetting'

const Home = () => {
  return (
    <div className='flex h-screen'>
      <Sidebar/>
      <div className='flex-1 overflow-y-auto'>
        <ProfileSetting/>
      </div>
    </div>
  )
}

export default Home