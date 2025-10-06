import React, { useState, useEffect } from 'react';
import axios from "axios";
import Swal from 'sweetalert2';
import './style.css';
import ROUTES from '../../../../Routes';

const FurnitureForm = ({ furniture, onClose, onSubmit }) => {
  const [id, setId] = useState("");
  const [name, setName] = useState('');
  const [color, setColor] = useState('');
  const [material, setMaterial] = useState('');
  const [amount, setAmount] = useState('');

  useEffect(() => {
    if (furniture) {
      setId(furniture.idArticulo);
      setName(furniture.nombre);
      setColor(furniture.color);
      setMaterial(furniture.material);
      setAmount(furniture.cantidad);
    }
  }, [furniture]);

  // Estado para manejar errores
  const [errors, setErrors] = useState({
    name: '',
    color: '',
    material: '',
    amount: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validar si los campos están vacíos
    let valid = true;
    let newErrors = { name: '', color: '', material: '', amount: '' };

    // Validación para nombre (solo letras y espacios)
    const nameRegex = /^[A-Za-z\s]+$/;
    if (!name) {
      newErrors.name = 'El nombre del mueble es requerido.';
      valid = false;
    } else if (!nameRegex.test(name)) {
      newErrors.name = 'El nombre solo debe contener letras y espacios.';
      valid = false;
    }

    // Validación para color (solo letras y espacios)
    const colorRegex = /^[A-Za-z\s]+$/;
    if (!color) {
      newErrors.color = 'El color del mueble es requerido.';
      valid = false;
    } else if (!colorRegex.test(color)) {
      newErrors.color = 'El color solo debe contener letras y espacios.';
      valid = false;
    }

    // Validación para material (solo letras y espacios)
    const materialRegex = /^[A-Za-z\s]+$/;
    if (!material) {
      newErrors.material = 'El material del mueble es requerido.';
      valid = false;
    } else if (!materialRegex.test(material)) {
      newErrors.material = 'El material solo debe contener letras y espacios.';
      valid = false;
    }

    // Validación para cantidad (número mayor a 0)
    if (!amount || amount <= 0 || isNaN(amount)) {
      newErrors.amount = 'La cantidad debe ser un número mayor que 0.';
      valid = false;
    }

    // Si hay errores, actualizamos el estado de errores y no enviamos el formulario
    if (!valid) {
      setErrors(newErrors);
      return;
    }

    // Si todos los campos son válidos, enviamos los datos
    axios.post(ROUTES.UPDATE_FURNITURE, {
      itemId: id,
      name,
      color,
      material,
      amount
    })
      .then(response => {
        // Si la solicitud es exitosa, muestra una alerta
        Swal.fire({
          icon: 'success',
          title: 'Mueble editado con éxito',
          text: 'El mueble ha sido editado correctamente.',
        });

        // Limpiar el formulario después de enviarlo
        setName('');
        setColor('');
        setMaterial('');
        setAmount('');
        setErrors({ name: '', color: '', material: '', amount: '' }); // Limpiar errores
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
      <h2>Editar Mueble</h2>

      <div className="form-group">
        <label htmlFor="name">Nombre:</label>
        <input
          type="text"
          id="name"
          placeholder="Ej. Mesa de madera"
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
          placeholder="Ej. Rojo"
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
          placeholder="Ej. Madera"
          value={material}
          onChange={(e) => setMaterial(e.target.value)}
        />
        {errors.material && <span className="error">{errors.material}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="quantity">Cantidad:</label>
        <input
          type="number"
          id="amount"
          value={amount}
          min={0}
          onChange={(e) => setAmount(e.target.value)}
        />
        {errors.amount && <span className="error">{errors.amount}</span>}
      </div>

      <div className="form-actions">
        <button type="submit">Guardar Cambios</button>
      </div>
    </form>
  );
};

export default FurnitureForm;
