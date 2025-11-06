import React, { useEffect } from 'react'
import { Outlet, useNavigate } from 'react-router'
import Sidebar from '../component/Sidebar'
import Cookies from 'js-cookie'
import TopNavbar from '../component/TopNavbar'
import ProfileSetting from '../pages/ProfileSetting'
const LayoutOne = () => {
  const token = Cookies.get('token')
  const navigate = useNavigate()
  console.log(token)

  useEffect(()=>{
    if(!token){
      navigate('/login')
    }
  },[])
  return (
    <>
    <div className='flex'>
    <Sidebar/>
    <div className='w-full ml-60'>
    <TopNavbar/>
    <div className='mt-10'>
      <ProfileSetting/>
    </div>
    </div>
    </div>
    <Outlet/>
    </>
  )
}

export default LayoutOne