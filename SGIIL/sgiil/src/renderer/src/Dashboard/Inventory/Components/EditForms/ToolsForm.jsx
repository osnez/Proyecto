import React, { useState, useEffect } from 'react';
import axios from "axios";
import Swal from 'sweetalert2';
import './style.css';
import ROUTES from '../../../../Routes';

const ToolsForm = ({ tool, onClose, onSubmit }) => {
  const [id, setId] = useState('');
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [quantity, setQuantity] = useState('');

  // Estado para manejar errores
  const [errors, setErrors] = useState({
    name: '',
    brand: '',
    quantity: ''
  });

  // Cargar los datos del artículo de herramienta seleccionado en el formulario
  useEffect(() => {
    if (tool) {
      setId(tool.idArticulo);
      setName(tool.nombre);
      setBrand(tool.marca);
      setQuantity(tool.cantidad);
    }
  }, [tool]);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar si los campos están vacíos o tienen formato incorrecto
    let valid = true;
    let newErrors = { name: '', brand: '', quantity: '' };

    // Validación para nombre (solo letras y espacios)
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!name || !nameRegex.test(name)) {
      newErrors.name = 'El nombre de la herramienta debe contener solo letras y espacios.';
      valid = false;
    }

    // Validación para marca (solo letras y espacios)
    const brandRegex = /^[A-Za-z\s]+$/;
    if (!brand || !brandRegex.test(brand)) {
      newErrors.brand = 'La marca debe contener solo letras y espacios.';
      valid = false;
    }

    // Validación para cantidad (número mayor que 0)
    const quantityRegex = /^[0-9]+$/; // Solo números
    if (!quantity || !quantityRegex.test(quantity) || quantity <= 0) {
      newErrors.quantity = 'La cantidad debe ser un número mayor que 0.';
      valid = false;
    }

    // Si hay errores, actualizamos el estado de errores y no enviamos el formulario
    if (!valid) {
      setErrors(newErrors);
      return;
    }

    // Si todos los campos son válidos, enviamos los datos
    const updatedTool = {
      itemId: id,
      name,
      brand,
      amount: quantity,
    };

    axios.post(ROUTES.UPDATE_TOOL, updatedTool)
      .then(response => {
        // Si la solicitud es exitosa, muestra una alerta
        Swal.fire({
          icon: 'success',
          title: 'Herramienta editada con éxito',
          text: 'La herramienta ha sido editada correctamente.',
        });

        // Limpiar el formulario después de enviarlo
        setName('');
        setBrand('');
        setQuantity('');
        setErrors({ name: '', brand: '', quantity: '' }); // Limpiar errores

        onClose(); // Cerrar el modal después de enviar los datos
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
      <h2>Editar Herramienta</h2>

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
        <label htmlFor="quantity">Cantidad:</label>
        <input
          type="number"
          id="quantity"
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

export default ToolsForm;
