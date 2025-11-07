import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './components/Home/Home'
import Login from './components/Login/Login'
import Register from './components/Register/Register'


 let router = createBrowserRouter([
  { path:'', element:<Layout/> , children:[
   {index:true, element:<Home/>},
   {path:'login' , element:<Login/>},
   {path:'register' , element:<Register/>},
   
  ]}
   
 ])


function App() {
  return <RouterProvider router={router}></RouterProvider>
}

export default App
