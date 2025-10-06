import React, { useEffect, useRef, useState } from "react";
import "./style.css";

const Card = React.memo(({ material, onAddToCart }) => {

  const boxTitleRef = useRef(null);
  const textRef = useRef(null);
  const [isOverflowing, setIsOverflowing] = useState(false);

  const checkVisibility = () => {
    const box = boxTitleRef.current;
    const text = textRef.current;

    // Verifica si el texto desborda el contenedor
    if (text.scrollHeight > box.offsetHeight) {
      setIsOverflowing(true);
    } else {
      setIsOverflowing(false);
    }
  };

  useEffect(() => {
    checkVisibility(); // Verificar visibilidad al cargar
    // Escuchar cambios de tamaño de la ventana
    window.addEventListener('resize', checkVisibility);

    // Limpiar el evento al desmontar el componente
    return () => {
      window.removeEventListener('resize', checkVisibility);
    };
  }, [material]); // Volver a verificar si el contenido cambia


  return (
    <div className="box">
      <div className="box-icon"><img src="/img/logo-tesci.png" alt="" /></div>
      <div className="box-label">
        <h1>
          Disponibles: {material.cantidad}
        </h1>
        {material.capacidad && (
          <h1>
            Cap. {material.capacidad}{material.unidad ? ` ${material.unidad}` : ''}
          </h1>
        )}
      </div>
      <div className="box-title" ref={boxTitleRef}>
        <div
          className={`scroll-wrapper ${isOverflowing ? 'scroll-up' : ''}`}
          ref={textRef}
        >
          {material.nombre}
        </div>
      </div>
      <div className="box-image">
        <img src="/img/card-logo.png" alt="" />
      </div>
      <div className="studio-button">
        <div className="studio-button-icon">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle></svg>
        </div>
        <div className="studio-button-label" onClick={onAddToCart}>
          Agregar solicitud
        </div>
      </div>
    </div>
  );
});

export default Card;
