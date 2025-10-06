import React from 'react'
import './style.css'

function Card({ name, ap1, ap2, enrollment, image, onClick }) {
  return (
    <div className='loan-card'>
      <img src={image} alt="" />

      <div className="info-container">
        <h1>{enrollment}</h1>
        <h2>{name}</h2>
        <h2>{ap1}</h2>
        <h2>{ap2}</h2>
      </div>

      <button onClick={onClick}>Ver</button>
    </div>
  )
}

export default Card