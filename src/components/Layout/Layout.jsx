import React, { useEffect, useState } from 'react'
import Navbar from '../Navbar/Navbar'
import Footer from '../Footer/Footer'
import { Outlet } from 'react-router-dom'

export default function Layout() {
    const [Counter, setCounter] = useState(0)
     useEffect(() => {}, [])
    
  return <>
  <Navbar/>
  <div className='container mx-auto py-6'>
  <Outlet>
    
  </Outlet>
  </div>
  
  </>
}
