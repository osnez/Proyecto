import React from 'react'
import Title from "../Components/Title/Title"

// Documento pdf a mostrar
import manual from './Document/Manual.pdf'


function Help() {
  return (
    <div className='sub-menu-container'>
      <Title text="Ayuda" />
      <div className="document-viewer">
        <iframe
          src={manual}
          width="100%"
          height="600px"
          title="Manual de Ayuda"
        />
      </div>
    </div>
  );
}

export default Help