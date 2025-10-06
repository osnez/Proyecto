import React, { useState, useEffect } from 'react';
import axios from "axios";
import Swal from 'sweetalert2';
import './style.css';
import ROUTES from '../../../../Routes';

const GlasswareForm = ({ glassware, onClose, onSubmit }) => {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [capacity, setCapacity] = useState('');
  const [quantity, setQuantity] = useState('');

  // Estado para manejar errores
  const [errors, setErrors] = useState({
    name: '',
    capacity: '',
    quantity: ''
  });

  // Cargar los datos del artículo de cristalería seleccionado en el formulario
  useEffect(() => {
    if (glassware) {
      setId(glassware.idArticulo);
      setName(glassware.nombre);
      setCapacity(glassware.capacidad);
      setQuantity(glassware.cantidad);
    }
  }, [glassware]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar si los campos están vacíos
    let valid = true;
    let newErrors = { name: '', capacity: '', quantity: '' };

    // Validación para nombre (solo letras y espacios)
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!name) {
      newErrors.name = 'El nombre de la cristalería es requerido.';
      valid = false;
    } else if (!nameRegex.test(name)) {
      newErrors.name = 'El nombre solo debe contener letras y espacios.';
      valid = false;
    }

    // Validación para capacidad (número mayor a 0)
    const capacityRegex = /^[0-9]+(\s?(ml|oz|kg|L|gr))?$/i;
    if (!capacity || !capacityRegex.test(capacity)) {
      newErrors.capacity = 'La capacidad debe ser un número (puede incluir "ml", "oz", "kg", "L", "gr" opcionalmente).';
      valid = false;
    }

    // Validación para cantidad (número mayor a 0)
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
    const updatedGlassware = {
      itemId: id,
      name,
      capacity,
      amount: quantity,
    };

    axios.post(ROUTES.UPDATE_GLASSWARE, updatedGlassware)
      .then(response => {
        // Si la solicitud es exitosa, muestra una alerta
        Swal.fire({
          icon: 'success',
          title: 'Cristalería editada con éxito',
          text: 'La cristalería ha sido editada correctamente.',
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
      <h2>Editar Cristalería</h2>

      <div className="form-group">
        <label htmlFor="name">Nombre:</label>
        <input
          type="text"
          id="name"
          placeholder="Ej. Vaso grande"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="capacity">Capacidad:</label>
        <input
          type="text"
          id="capacity"
          placeholder="Ej. 500"
          value={capacity}
          onChange={(e) => setCapacity(e.target.value)}
        />
        {errors.capacity && <span className="error">{errors.capacity}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="quantity">Cantidad:</label>
        <input
          type="number"
          id="quantity"
          placeholder="Ej. 10"
          value={quantity}
          min={0}
          onChange={(e) => setQuantity(e.target.value)}
        />
        {errors.quantity && <span className="error">{errors.quantity}</span>}
      </div>

      <div className="form-actions">
        <button type="submit">Guardar Cambios</button>
      </div>
    </form>
  );
};

export default GlasswareForm;
