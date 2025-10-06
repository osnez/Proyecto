import React, { useState, useEffect } from 'react'
import axios from 'axios'
import Swal from 'sweetalert2'
import './style.css'
import ROUTES from '../../../../Routes'

const ReactiveForm = ({ reactive, onClose }) => {
  const [id, setId] = useState('')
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

  useEffect(() => {
    if (reactive) {
      setId(reactive.idArticulo)
      setName(reactive.nombre)
      setType(reactive.tipo)
      setCapacity(reactive.capacidad)
      setUnit(reactive.unidad)
      setLevel(reactive.nivel)
      setQuantity(reactive.cantidad)
    }
  }, [reactive])

  const handleSubmit = (e) => {
    e.preventDefault()

    // Validar si los campos están vacíos o contienen datos incorrectos
    let valid = true
    let newErrors = { name: '', type: '', unit: '', quantity: '', capacity: '', level: '' }

    // Validación para nombre (solo letras y espacios)
    const nameRegex = /^[A-Za-z\s]+$/
    if (!name || !nameRegex.test(name)) {
      newErrors.name = 'El nombre del reactivo debe contener solo letras y espacios.'
      valid = false
    }

    // Validación para tipo (debe ser seleccionado)
    if (!type) {
      newErrors.type = 'El tipo del reactivo es requerido.'
      valid = false
    }

    // Validación para capacidad (número mayor que 0, solo números)
    const capacityRegex = /^[0-9]+(\.[0-9]+)?$/ // Para permitir números y decimales
    if (!capacity || !capacityRegex.test(capacity) || capacity <= 0) {
      newErrors.capacity = 'La capacidad debe ser un número mayor que 0.'
      valid = false
    }

    // Validación para unidad de medida (solo letras y números permitidos)
    const unitRegex = /^[A-Za-z0-9\s]+$/
    if (!unit || !unitRegex.test(unit)) {
      newErrors.unit = 'La unidad de medida debe contener solo letras, números y espacios.'
      valid = false
    }

    // Validación para nivel (solo letras permitidas)
    const levelRegex = /^[A-Za-z0-9\s\-]+$/
    if (!level || !levelRegex.test(level)) {
      newErrors.level =
        'El nivel es requerido y solo puede contener letras, números, espacios y guiones medios.'
      valid = false
    }

    // Validación para cantidad (número mayor que 0)
    const quantityRegex = /^[0-9]+$/ // Solo números
    if (!quantity || !quantityRegex.test(quantity) || quantity <= 0) {
      newErrors.quantity = 'La cantidad debe ser un número mayor que 0.'
      valid = false
    }

    // Si hay errores, actualizamos el estado de errores y no enviamos el formulario
    if (!valid) {
      setErrors(newErrors)
      return
    }

    // Si todos los campos son válidos, enviamos los datos
    const updatedReactive = {
      itemId: id,
      name,
      type,
      capacity,
      unit,
      level,
      amount: quantity
    }

    axios
      .post(ROUTES.UPDATE_REACTIVE, updatedReactive)
      .then((response) => {
        // Si la solicitud es exitosa, muestra una alerta
        Swal.fire({
          icon: 'success',
          title: 'Reactivo editado con éxito',
          text: 'El reactivo ha sido editado correctamente.'
        })

        // Limpiar el formulario después de enviarlo
        setName('')
        setType('')
        setCapacity('')
        setUnit('')
        setLevel('')
        setQuantity('')
        setErrors({ name: '', type: '', unit: '', quantity: '', capacity: '', level: '' }) // Limpiar errores

        onClose() // Cerrar el modal después de enviar los datos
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
      <h2>Editar Reactivo</h2>

      <div className="form-group">
        <label htmlFor="name">Nombre:</label>
        <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="type">Tipo:</label>
        <select onChange={(e) => setType(e.target.value)} value={type}>
          <option value="" disabled>
            Seleccione un tipo
          </option>
          <option value="Solido">Sólido</option>
          <option value="Acido">Ácido</option>
          <option value="Liquido">Líquido</option>
          <option value="Polvo">Polvo</option>
        </select>
        {errors.type && <span className="error">{errors.type}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="capacity">Capacidad:</label>
        <input
          type="number"
          step="0.1"
          id="capacity"
          value={capacity}
          min={0}
          onChange={(e) => setCapacity(e.target.value)}
        />
        {errors.capacity && <span className="error">{errors.capacity}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="unit">Unidad de Medida:</label>
        <input type="text" id="unit" value={unit} onChange={(e) => setUnit(e.target.value)} />
        {errors.unit && <span className="error">{errors.unit}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="level">Nivel:</label>
        <input type="text" id="level" value={level} onChange={(e) => setLevel(e.target.value)} />
        {errors.level && <span className="error">{errors.level}</span>}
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
  )
}

export default ReactiveForm
