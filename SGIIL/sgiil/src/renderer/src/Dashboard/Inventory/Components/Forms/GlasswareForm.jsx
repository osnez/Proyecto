import React, { useState } from 'react';
import axios from "axios";
import Swal from 'sweetalert2';
import './style.css';
import ROUTES from '../../../../Routes';

const GlasswareForm = () => {
  const [name, setName] = useState('');
  const [capacity, setCapacity] = useState('');
  const [quantity, setQuantity] = useState('');

  // Estado para manejar errores
  const [errors, setErrors] = useState({
    name: '',
    capacity: '',
    quantity: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar si los campos están vacíos o tienen valores incorrectos
    let valid = true;
    let newErrors = { name: '', capacity: '', quantity: '' };

    // Validación del nombre (solo letras y espacios)
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!name || !nameRegex.test(name)) {
      newErrors.name = 'El nombre de la cristalería es requerido y solo puede contener letras y espacios.';
      valid = false;
    }

    // Validación de la capacidad (solo números y opcionalmente)
    const capacityRegex = /^[0-9]+(\s?(ml|oz|kg|L|gr))?$/i;
    if (!capacity || !capacityRegex.test(capacity)) {
      newErrors.capacity = 'La capacidad debe ser un número (puede incluir "ml", "oz", "kg", "L", "gr" opcionalmente).';
      valid = false;
    }

    // Validación de la cantidad (solo números mayores a 0)
    if (!quantity || quantity <= 0 || isNaN(quantity)) {
      newErrors.quantity = 'La cantidad debe ser un número mayor que 0.';
      valid = false;
    }

    // Si hay errores, actualizamos el estado de errores y no enviamos el formulario
    if (!valid) {
      setErrors(newErrors);
      return;
    }

    // Si todos los campos son válidos, enviamos los datos
    axios.post(ROUTES.REGISTER_GLASSWARE, {
      name,
      capacity,
      amount: quantity,
      image: ""  // Asumo que no se está usando imagen, pero se deja para el envío
    })
      .then(response => {
        // Si la solicitud es exitosa, muestra una alerta
        Swal.fire({
          icon: 'success',
          title: 'Cristalería registrada con éxito',
          text: 'La cristalería ha sido registrada correctamente en el inventario.',
        });

        // Limpiar el formulario después de enviarlo
        setName('');
        setCapacity('');
        setQuantity('');
        setErrors({ name: '', capacity: '', quantity: '' }); // Limpiar errores
      })
      .catch(error => {
        // Si ocurre un error, muestra una alerta de error
        Swal.fire({
          icon: 'error',
          title: 'Error al registrar la cristalería',
          text: 'Hubo un problema al registrar la cristalería. Intenta nuevamente.',
        });
      });
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>Registrar Cristalería</h2>

      <div className="form-group">
        <label htmlFor="name">Nombre:</label>
        <input
          type="text"
          id="name"
          value={name}
          placeholder='Ej. Pipeta'
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="capacity">Capacidad:</label>
        <input
          type="text"
          id="capacity"
          value={capacity}
          placeholder='Ej. 10 ml'
          onChange={(e) => setCapacity(e.target.value)}
        />
        {errors.capacity && <span className="error">{errors.capacity}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="quantity">Cantidad:</label>
        <input
          type="number"
          id="quantity"
          placeholder='0'
          value={quantity}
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

export default GlasswareForm;
