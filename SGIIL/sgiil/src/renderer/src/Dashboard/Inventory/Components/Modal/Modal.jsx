import React from 'react';
import './style.css'; 
import Icon from '../../../Components/Icon/Icon';
import { faX } from '@fortawesome/free-solid-svg-icons';

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <div className="inventory-modal-overlay" onClick={onClose}>
      <div className="inventory-modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          <Icon css="modal-lab-close" icon={faX} />
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
