import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import './style.css';
import ROUTES from '../../../../Routes';

const MachineryForm = () => {
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [serialNumber, setSerialNumber] = useState('');
  const [quantity, setQuantity] = useState('');

  // Estado para manejar errores
  const [errors, setErrors] = useState({
    name: '',
    brand: '',
    model: '',
    serialNumber: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar si los campos están vacíos o tienen valores incorrectos
    let valid = true;
    let newErrors = { name: '', brand: '', model: '', serialNumber: '' };

    // Validación del nombre (solo letras, números y espacios)
    const nameRegex = /^[A-Za-z0-9\s]+$/;
    if (!name || !nameRegex.test(name)) {
      newErrors.name = 'El nombre de la maquinaria es requerido y solo puede contener letras, números y espacios.';
      valid = false;
    }

    // Validación de la marca (solo letras y espacios)
    const brandRegex = /^[A-Za-z\s]+$/;
    if (!brand || !brandRegex.test(brand)) {
      newErrors.brand = 'La marca es requerida y solo puede contener letras y espacios.';
      valid = false;
    }

    // Validación del modelo (solo letras, números y espacios)
    const modelRegex = /^[A-Za-z0-9\s]+$/;
    if (!model || !modelRegex.test(model)) {
      newErrors.model = 'El modelo es requerido y solo puede contener letras, números y espacios.';
      valid = false;
    }

    // Validación del número de serie (puede contener letras, números y guiones)
    const serialNumberRegex = /^[A-Za-z0-9\-]+$/;
    if (!serialNumber || !serialNumberRegex.test(serialNumber)) {
      newErrors.serialNumber = 'El número de serie es requerido y solo puede contener letras, números y guiones.';
      valid = false;
    }

    // Si hay errores, actualizamos el estado de errores y no enviamos el formulario
    if (!valid) {
      setErrors(newErrors);
      return;
    }

    // Si todos los campos son válidos, enviamos los datos
    axios.post(ROUTES.REGISTER_MACHINERY, {
      name,
      brand,
      model,
      serialNumber
    })
      .then(response => {
        // Si la solicitud es exitosa, muestra una alerta
        Swal.fire({
          icon: 'success',
          title: 'Maquinaria registrada con éxito',
          text: 'La maquinaria ha sido registrada correctamente en el inventario.',
        });

        // Limpiar el formulario después de enviarlo
        setName('');
        setBrand('');
        setModel('');
        setSerialNumber('');
        setQuantity('');
        setErrors({ name: '', brand: '', model: '', serialNumber: '', quantity: '' }); // Limpiar errores
      })
      .catch(error => {
        // Si ocurre un error, muestra una alerta de error
        Swal.fire({
          icon: 'error',
          title: 'Error al registrar la maquinaria',
          text: 'Hubo un problema al registrar la maquinaria. Intenta nuevamente.',
        });
      });
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>Registrar Maquinaria</h2>

      <div className="form-group">
        <label htmlFor="name">Nombre:</label>
        <input
          type="text"
          id="name"
          value={name}
          placeholder='Ej. Fresadora CNC'
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="brand">Marca:</label>
        <input
          type="text"
          id="brand"
          value={brand}
          placeholder='Ej. VF1'
          onChange={(e) => setBrand(e.target.value)}
        />
        {errors.brand && <span className="error">{errors.brand}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="model">Modelo:</label>
        <input
          type="text"
          id="model"
          value={model}
          placeholder='Ej. SERIE VF'
          onChange={(e) => setModel(e.target.value)}
        />
        {errors.model && <span className="error">{errors.model}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="serialNumber">Número de Serie:</label>
        <input
          type="text"
          id="serialNumber"
          value={serialNumber}
          placeholder='Ej. 12-3455-HG1245'
          onChange={(e) => setSerialNumber(e.target.value)}
        />
        {errors.serialNumber && <span className="error">{errors.serialNumber}</span>}
      </div>

      <div className="form-actions">
        <button type="submit">Registrar</button>
      </div>
    </form>
  );
};

export default MachineryForm;
