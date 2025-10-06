import React, { useState } from 'react';
import axios from 'axios'; // Para el envío de datos
import Swal from 'sweetalert2'; // Para alertas
import './style.css';
import ROUTES from '../../../../Routes';

const ToolsForm = () => {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [quantity, setQuantity] = useState('');

  // Estado para manejar errores
  const [errors, setErrors] = useState({
    name: '',
    brand: '',
    quantity: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar si los campos están vacíos o tienen valores incorrectos
    let valid = true;
    let newErrors = { name: '', brand: '', quantity: '' };

    // Validar Nombre (solo letras y espacios)
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!name) {
      newErrors.name = 'El nombre de la herramienta es requerido.';
      valid = false;
    } else if (!nameRegex.test(name)) {
      newErrors.name = 'El nombre solo debe contener letras y espacios.';
      valid = false;
    }

    // Validar Marca (solo letras y espacios)
    const brandRegex = /^[A-Za-z\s]+$/;
    if (!brand) {
      newErrors.brand = 'La marca es requerida.';
      valid = false;
    } else if (!brandRegex.test(brand)) {
      newErrors.brand = 'La marca solo debe contener letras y espacios.';
      valid = false;
    }

    // Validar Cantidad (solo números mayores a 0)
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
    axios.post(ROUTES.REGISTER_TOOL, {
      name,
      brand,
      amount: quantity,
      image: ""
    })
      .then(response => {
        // Si la solicitud es exitosa, muestra una alerta
        Swal.fire({
          icon: 'success',
          title: 'Herramienta registrada con éxito',
          text: 'La herramienta ha sido registrada correctamente.',
        });

        // Limpiar el formulario después de enviarlo
        setName('');
        setBrand('');
        setQuantity('');
        setErrors({ name: '', brand: '', quantity: '' }); // Limpiar errores
      })
      .catch(error => {
        // Si ocurre un error, muestra una alerta de error
        Swal.fire({
          icon: 'error',
          title: 'Error al registrar la herramienta',
          text: 'Hubo un problema al registrar la herramienta. Intenta nuevamente.',
        });
      });
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>Registrar Herramienta</h2>

      <div className="form-group">
        <label htmlFor="name">Nombre:</label>
        <input
          type="text"
          id="name"
          placeholder="Ej. Taladro"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="brand">Marca:</label>
        <input
          type="text"
          id="brand"
          placeholder="Ej. Bosch"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
        />
        {errors.brand && <span className="error">{errors.brand}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="quantity">Cantidad:</label>
        <input
          type="number"
          id="quantity"
          value={quantity}
          placeholder='Ej. 9'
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

export default ToolsForm;
