import React from 'react'

import { RouterProvider } from 'react-router-dom'
import { MyMap } from './Routs/Map'
import AuthContex from './Context/AuthContex'


const App = () => {
  return (
    <AuthContex>
      <RouterProvider router={MyMap}/> 
    </AuthContex>
  )
}

export default App