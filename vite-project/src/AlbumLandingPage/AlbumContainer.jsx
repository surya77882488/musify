import React from 'react'
import AlbumContent from './AlbumContent'
import AlbumSidebar from './AlbumSidebar'

const AlbumContainer = () => {
  return (
    <section className='w-full min-h-[calc(100vh-70px)] bg-slate-800 flex overflow-auto'>
         <AlbumSidebar/>
         <AlbumContent/>
    </section>
  )
}

export default AlbumContainer