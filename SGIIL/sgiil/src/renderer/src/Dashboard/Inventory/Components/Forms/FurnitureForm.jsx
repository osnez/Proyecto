import React, { useState } from 'react';
import axios from "axios";
import Swal from 'sweetalert2';
import './style.css';
import ROUTES from '../../../../Routes';

const FurnitureForm = () => {
  const [name, setName] = useState('');
  const [color, setColor] = useState('');
  const [material, setMaterial] = useState('');
  const [amount, setQuantity] = useState('0');

  // Estado para manejar errores
  const [errors, setErrors] = useState({
    name: '',
    color: '',
    material: '',
    quantity: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar si los campos están vacíos o tienen caracteres no permitidos
    let valid = true;
    let newErrors = { name: '', color: '', material: '', quantity: '' };

    // Validación del nombre (solo letras y espacios)
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!name || !nameRegex.test(name)) {
      newErrors.name = 'El nombre del mueble es requerido y solo puede contener letras y espacios.';
      valid = false;
    }

    // Validación del color (solo letras y espacios)
    const colorRegex = /^[A-Za-z\s]+$/;
    if (!color || !colorRegex.test(color)) {
      newErrors.color = 'El color del mueble es requerido y solo puede contener letras y espacios.';
      valid = false;
    }

    // Validación del material (solo letras y espacios)
    const materialRegex = /^[A-Za-z\s]+$/;
    if (!material || !materialRegex.test(material)) {
      newErrors.material = 'El material del mueble es requerido y solo puede contener letras y espacios.';
      valid = false;
    }

    // Validación de la cantidad (solo números enteros mayores a 0)
    if (!amount || amount <= 0 || isNaN(amount)) {
      newErrors.quantity = 'La cantidad debe ser un número mayor que 0.';
      valid = false;
    }

    // Si hay errores, actualizamos el estado de errores y no enviamos el formulario
    if (!valid) {
      setErrors(newErrors);
      return;
    }

    // Si todos los campos son válidos, enviamos los datos
    axios.post(ROUTES.REGISTER_FURNITURE, {
      name,
      color,
      material,
      amount
    })
      .then(response => {
        // Si la solicitud es exitosa, muestra una alerta
        Swal.fire({
          icon: 'success',
          title: 'Mueble registrado con éxito',
          text: 'El mueble ha sido registrado correctamente en el inventario.',
        });

        // Limpiar el formulario después de enviarlo
        setName('');
        setColor('');
        setMaterial('');
        setQuantity('0');
        setErrors({ name: '', color: '', material: '', quantity: '' }); // Limpiar errores
      })
      .catch(error => {
        // Si ocurre un error, muestra una alerta de error
        Swal.fire({
          icon: 'error',
          title: 'Error al registrar el mueble',
          text: 'Hubo un problema al registrar el mueble. Intenta nuevamente.',
        });
      });
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>Registrar Mueble</h2>

      <div className="form-group">
        <label htmlFor="name">Nombre:</label>
        <input
          type="text"
          id="name"
          placeholder='Ej. Mesa de trabajo'
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="color">Color:</label>
        <input
          type="text"
          id="color"
          placeholder='Ej. Café'
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
        {errors.color && <span className="error">{errors.color}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="material">Material:</label>
        <input
          type="text"
          id="material"
          placeholder='Ej. Madera'
          value={material}
          onChange={(e) => setMaterial(e.target.value)}
        />
        {errors.material && <span className="error">{errors.material}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="quantity">Cantidad:</label>
        <input
          type="number"
          id="quantity"
          value={amount}
          min={0}
          onChange={(e) => setQuantity(e.target.value)}
        />
        {errors.quantity && <span className="error">{errors.quantity}</span>}
      </div>

      <div className="form-actions">
        <button type="submit">Registrar</button>
      </div>
    </form>
  );
};

export default FurnitureForm;
