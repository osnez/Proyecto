import React from 'react'
import Icon from '../../../Components/Icon/Icon'
import './style.css'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'

function Card({ css, children }) {
  return (
    <div className={css}>
      <div className="card-content">
        {children}
      </div>
    </div>
  )
}

export default Card