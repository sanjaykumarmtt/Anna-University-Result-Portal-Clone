import React, { useState } from "react"
import { Routes, Route, Link } from 'react-router-dom';
import Heat from "./header";
import Edite from "./Edite";
import Newvalu from "./savenewval";
import Table from "./showtable";
import { Frent } from "../login.js/frendand";
import { Tables } from "../login.js/table";
import { GoArrowLeft } from "react-icons/go";
import Login from "./login";


function Admin() {
   
  return <div className=" relative">
    <Heat />
  
    <div className="h-[90vh] pl-10  w-64 bg-gray-400 flex flex-col gap-5 ml-1">
      <nav className="mt-5 font-bold">APPLICATION</nav>

      <ul className="flex flex-col gap-2 text-gray-700 ">
        <li ><Link to="/table" > Show table </Link></li>
        <li><Link to="/seve">Insert New Data</Link> </li>
        {/* <li><Link to="/edite"> Edite</Link> </li> */}
      </ul>
      <a href="/" className="mt-[420px] hover:scale-90 duration-500"><GoArrowLeft className="text-2xl "/></a>
    </div>
  
    <Routes>
      <Route path='/' element={<Frent/>}></Route>
      <Route path="/usertable/:id" element={<Tables/>}></Route>
      <Route path='/table' element={<Table />}></Route>
      <Route path="/seve" element={<Newvalu />}></Route>
      <Route path="/edite/:id" element={<Edite />}></Route>
      <Route path="/login" element={<Login />}></Route>
    </Routes>
  </div>
}
export default Admin