//ProfileContent.jsx
import React from 'react'
import { Outlet } from 'react-router-dom'

const ProfileContent = () => {
  return (
    <section className='basis-[84%]'>
     <Outlet/>
    </section>
  )
}

export default ProfileContent