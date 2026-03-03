import React from 'react'
import Admincontent from './Admincontent'
import Adminsidebar from './Adminsiderbar'

const Admincontainer = () => {
  return (
    <><section className='flex '>
          <Adminsidebar/>
          <Admincontent/>
    </section>
    </>
  )
}

export default Admincontainer