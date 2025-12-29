import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle";
import "bootstrap-icons/font/bootstrap-icons.css";
import Topbar from './KANAKA/TopBar';
import Header from './KANAKA/Header';
import Footer from './KANAKA/Footer';
import Routing from './KANAKA/Routing';
import { createContext,useState } from 'react';
export const loginStatus = createContext()


const App = () => {
  const[token,setToken] = useState("");
  return (
    <div className='App '>
      <loginStatus.Provider value = {[token,setToken]}>
   <Topbar/>
   <Header/>
   <Routing/>
   <Footer/>
   </loginStatus.Provider>
 
    </div>
 
  )
}

export default App