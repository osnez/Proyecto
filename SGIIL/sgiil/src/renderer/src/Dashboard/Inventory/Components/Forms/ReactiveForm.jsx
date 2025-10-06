import React, { useState } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import './style.css'
import ROUTES from '../../../../Routes'

const ReactiveForm = () => {
  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const [capacity, setCapacity] = useState('')
  const [unit, setUnit] = useState('')
  const [level, setLevel] = useState('')
  const [quantity, setQuantity] = useState('')

  // Estado para manejar errores
  const [errors, setErrors] = useState({
    name: '',
    type: '',
    capacity: '',
    unit: '',
    quantity: '',
    level: ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validar si los campos están vacíos o tienen valores incorrectos
    let valid = true
    let newErrors = { name: '', type: '', capacity: '', unit: '', quantity: '', level: '' }

    // Validación del nombre (solo letras y espacios)
    const nameRegex = /^[A-Za-z\s]+$/
    if (!name || !nameRegex.test(name)) {
      newErrors.name =
        'El nombre del reactivo es requerido y solo puede contener letras y espacios.'
      valid = false
    }

    // Validación del tipo
    if (!type) {
      newErrors.type = 'El tipo de reactivo es requerido.'
      valid = false
    }

    // Validación de la capacidad (números positivos)
    if (!capacity || capacity <= 0 || isNaN(capacity)) {
      newErrors.capacity = 'La capacidad debe ser un número mayor que 0.'
      valid = false
    }

    // Validación de la unidad de medida (solo letras y espacios)
    const unitRegex = /^[A-Za-z\s]+$/
    if (!unit || !unitRegex.test(unit)) {
      newErrors.unit = 'La unidad de medida es requerida y solo puede contener letras y espacios.'
      valid = false
    }

    // Validación del nivel (solo letras y espacios)
    const levelRegex = /^[A-Za-z0-9\s\-]+$/
    if (!level || !levelRegex.test(level)) {
      newErrors.level =
        'El nivel es requerido y solo puede contener letras, números, espacios y guiones medios.'
      valid = false
    }

    // Validación de la cantidad (solo números mayores a 0)
    if (!quantity || quantity <= 0 || isNaN(quantity)) {
      newErrors.quantity = 'La cantidad debe ser un número mayor que 0.'
      valid = false
    }

    // Si hay errores, actualizamos el estado de errores y no enviamos el formulario
    if (!valid) {
      setErrors(newErrors)
      return
    }

    // Si todos los campos son válidos, enviamos los datos
    axios
      .post(ROUTES.REGISTER_REACTIVE, {
        name,
        unit,
        capacity,
        type,
        level,
        image: '',
        amount: quantity
      })
      .then((response) => {
        // Si la solicitud es exitosa, muestra una alerta
        Swal.fire({
          icon: 'success',
          title: 'Reactivo registrado con éxito',
          text: 'El reactivo ha sido registrado correctamente.'
        })

        // Limpiar el formulario después de enviarlo
        setName('')
        setType('')
        setUnit('')
        setLevel('')
        setQuantity('')
        setErrors({ name: '', type: '', unit: '', quantity: '', level: '', capacity: '' }) // Limpiar errores
      })
      .catch((error) => {
        // Si ocurre un error, muestra una alerta de error
        Swal.fire({
          icon: 'error',
          title: 'Error al registrar el reactivo',
          text: 'Hubo un problema al registrar el reactivo. Intenta nuevamente.'
        })
      })
  }

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <h2>Registrar Reactivo</h2>

      <div className="form-group">
        <label htmlFor="name">Nombre:</label>
        <input
          type="text"
          id="name"
          placeholder="Ej. Reactivo X"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="capacity">Capacidad:</label>
        <input
          type="number"
          step="0.1"
          id="capacity"
          placeholder="Ej. 50.5"
          value={capacity}
          min={0}
          onChange={(e) => setCapacity(e.target.value)}
        />
        {errors.capacity && <span className="error">{errors.capacity}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="unit">Unidad de Medida:</label>
        <input
          type="text"
          id="unit"
          placeholder="Ej. L"
          maxLength={3}
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
        />
        {errors.unit && <span className="error">{errors.unit}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="level">Nivel:</label>
        <input
          type="text"
          id="level"
          placeholder="Ej. G-01"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        />
        {errors.level && <span className="error">{errors.level}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="quantity">Cantidad de botes:</label>
        <input
          type="number"
          id="quantity"
          placeholder="Ej. 5"
          value={quantity}
          min={0}
          onChange={(e) => setQuantity(e.target.value)}
        />
        {errors.quantity && <span className="error">{errors.quantity}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="type">Tipo:</label>
        <select onChange={(e) => setType(e.target.value)} value={type}>
          <option value="" defaultChecked>
            Seleccione un tipo
          </option>
          <option value="Solido">Sólido</option>
          <option value="Acido">Ácido</option>
          <option value="Liquido">Líquido</option>
          <option value="Polvo">Polvo</option>
          <option value="Base">Base</option>
        </select>
        {errors.type && <span className="error">{errors.type}</span>}
      </div>

      <div className="form-actions">
        <button type="submit">Registrar</button>
      </div>
    </form>
  )
}

export default ReactiveForm
