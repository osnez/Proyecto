import React from 'react';
import Icon from "../../../Components/Icon/Icon.jsx"
import './style.css'
import { faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons';

function Card({ lab, onClick }) {
  return (
    <div className="lab-card" onClick={() => onClick(lab.nombre)}>
      <h3>{lab.nombre}</h3>
      <p>ID: {lab.idLaboratorio}</p>
      <img src={lab.foto} alt={lab.nombre} />
      <Icon css="lab-card-icon" icon={faArrowUpRightFromSquare} />
    </div>
  );
}

export default Card;
