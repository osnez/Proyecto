import React from 'react';
import './style.css'


const SelectionBar = ({ activeSection, setActiveSection, handleOpenModal }) => {

  return (
    <div className="section-bar">
      <div className="section-options">
        <div className="buttons-selection">
          {['Reactivos', 'Accesorios', 'Cristalería', 'Muebles', 'Maquinaria'].map((section) => (
            <button
              key={section}
              className={activeSection === section ? 'active' : ''}
              onClick={() => setActiveSection(section)}
            >
              {section}
            </button>
          ))}
        </div>
      </div>
      <button className="register-item-button" onClick={handleOpenModal}>Registrar</button>
    </div>
  );
};

export default SelectionBar;
