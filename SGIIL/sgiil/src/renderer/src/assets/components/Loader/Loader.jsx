import React from 'react'
import './style.css'

function Loader() {
  return (
<div className="loader-wrapper">
    <div className="circle"></div>
    <div className="circle"></div>
    <div className="circle"></div>
    <div className="shadow"></div>
    <div className="shadow"></div>
    <div className="shadow"></div>
</div>
  )
}

export default Loader