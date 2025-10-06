import React from 'react'
import './style.css'
import Loader from '../Loader/Loader'

function Button(props) {
  return (
    <button className="form-button">
      {props.loading ?
        <Loader />
        :
        <span className="form-button-txt">{props.text}</span>
      }
    </button>
  )
}

export default Button