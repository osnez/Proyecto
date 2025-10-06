import React from 'react';
import Icon from "../../../Components/Icon/Icon.jsx"
import { faX } from '@fortawesome/free-solid-svg-icons';
import AssignamentsCalendar from '../Calendar/AssignamentsCalendar';

import './style.css';

function Modal({ isOpen, closeModal, title, labId }) {
  if (!isOpen) return null;

  return (
    <div className="assignament-modal-overlay" onClick={closeModal}>
      <div className="assignament-modal-content" onClick={(e) => e.stopPropagation()}>
        <h2 className='title'>{title}</h2>
        <button className="close-btn" onClick={closeModal}>
          <Icon css="modal-lab-close" icon={faX} />
        </button>
        <AssignamentsCalendar closeModal={closeModal} labId={labId}/>
      </div>
    </div>
  );
}

export default Modal;