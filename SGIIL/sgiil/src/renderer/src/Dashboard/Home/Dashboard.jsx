import React from 'react'
import { Outlet, useOutletContext } from 'react-router-dom'
import Navbar from './Components/Navbar/Navbar'
import './style.css'

function Dashboard() {
  const userData = useOutletContext();
  return (
    <div className="dashboard-container">
      <div className="navbar-container">
        <Navbar />
      </div>
      <div className="content-outlet">
        <Outlet context={userData} />
      </div>
    </div>
  )
}

export default Dashboard