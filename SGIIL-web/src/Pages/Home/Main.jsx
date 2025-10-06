import React, { useState } from 'react'
import { Outlet, useNavigate, useOutletContext } from 'react-router-dom'

import axios from 'axios';
import Swal from 'sweetalert2';

import Navbar from './Components/Navbar/Navbar'

import './style.css'
import ROUTES from '../../Routes';

function Main() {

  const userData = useOutletContext();

  return (
    <div className='main-container'>
      <Navbar />
      <div className="main-content">
        <Outlet context={userData} />
      </div>
    </div>
  )
}

export default Main