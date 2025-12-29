import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'





import Contact from './Contact'
import Gallery from './Gallery'
import Collections from './Collections'
import Login from './AdminDahboard/Login'
import Dashboard from './AdminDahboard/Dashboard'
import CollectionDetails from './CollectionDetails'

import Cart from './Cart'









const Routing = () => {
  return (
    <Routes>
      <Route path='/' Component={Home}/>
      <Route path='/about' Component={About}/>
       <Route path='/collections' Component={Collections}/>
      <Route path='/gallery' Component={Gallery}/>
    
      
      
      
     
      <Route path='/contact' Component={Contact}/>
      <Route path='/admin' Component={Login}/>
        <Route path='/dashboard' Component={Dashboard}/>
         <Route path='/CollectionDetails/:id' Component={CollectionDetails}/>
         <Route path="/cart" Component={Cart} />
     
  
      
    </Routes>
  )
}

export default Routing




