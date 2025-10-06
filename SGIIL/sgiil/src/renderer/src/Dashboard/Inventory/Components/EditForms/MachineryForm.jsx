import React, { useState, useEffect } from 'react';
import axios from "axios";
import Swal from 'sweetalert2';
import './style.css';
import ROUTES from '../../../../Routes';

const MachineryForm = ({ machinery, onClose, onSubmit }) => {
  const [id, setId] = useState('');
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
    quantity: ''
  });

  // Cargar los datos del artículo de maquinaria seleccionado en el formulario
  useEffect(() => {
    if (machinery) {
      setId(machinery.idArticulo);
      setName(machinery.nombre);
      setBrand(machinery.marca);
      setModel(machinery.modelo);
      setSerialNumber(machinery.noSerie);
      setQuantity(machinery.cantidad);
    }
  }, [machinery]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar si los campos están vacíos o contienen datos incorrectos
    let valid = true;
    let newErrors = { name: '', brand: '', model: '', serialNumber: '', quantity: '' };

    // Validación para nombre (solo letras y espacios)
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!name) {
      newErrors.name = 'El nombre de la maquinaria es requerido.';
      valid = false;
    } else if (!nameRegex.test(name)) {
      newErrors.name = 'El nombre solo debe contener letras y espacios.';
      valid = false;
    }

    // Validación para marca (solo letras y espacios)
    if (!brand) {
      newErrors.brand = 'La marca es requerida.';
      valid = false;
    } else if (!nameRegex.test(brand)) {
      newErrors.brand = 'La marca solo debe contener letras y espacios.';
      valid = false;
    }

    // Validación para modelo (alfanumérico y espacios permitidos)
    const modelRegex = /^[A-Za-z0-9\s]+$/;
    if (!model) {
      newErrors.model = 'El modelo es requerido.';
      valid = false;
    } else if (!modelRegex.test(model)) {
      newErrors.model = 'El modelo solo puede contener letras, números y espacios.';
      valid = false;
    }

    // Validación para número de serie (alfanumérico)
    const serialNumberRegex = /^[A-Za-z0-9]+$/;
    if (!serialNumber) {
      newErrors.serialNumber = 'El número de serie es requerido.';
      valid = false;
    } else if (!serialNumberRegex.test(serialNumber)) {
      newErrors.serialNumber = 'El número de serie solo puede contener letras y números.';
      valid = false;
    }

    // Validación para cantidad (número mayor que 0)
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
    const updatedMachinery = {
      itemId: id,
      name,
      brand,
      model,
      serialNumber,
      quantity
    };

    axios.post(ROUTES.UPDATE_MACHINERY, updatedMachinery)
      .then(response => {
        // Si la solicitud es exitosa, muestra una alerta
        Swal.fire({
          icon: 'success',
          title: 'Maquinaria editada con éxito',
          text: 'La maquinaria ha sido editada correctamente.',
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
      <h2>Editar Maquinaria</h2>

      <div className="form-group">
        <label htmlFor="name">Nombre:</label>
        <input
          type="text"
          id="name"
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
          value={brand}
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
          onChange={(e) => setModel(e.target.value)}
        />
        {errors.model && <span className="error">{errors.model}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="serialNumber">No. Serie:</label>
        <input
          type="text"
          id="serialNumber"
          value={serialNumber}
          onChange={(e) => setSerialNumber(e.target.value)}
        />
        {errors.serialNumber && <span className="error">{errors.serialNumber}</span>}
      </div>

      <div className="form-actions">
        <button type="submit">Guardar Cambios</button>
      </div>
    </form>
  );
};

export default MachineryForm;
