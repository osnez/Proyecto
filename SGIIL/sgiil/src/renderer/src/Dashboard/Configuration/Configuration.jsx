import React, { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import Title from '../Components/Title/Title'
import axios from 'axios' // Import axios
import Loader from '../../assets/components/Loader/Loader'
import './style.css'
import ROUTES from '../../Routes'
import Swal from 'sweetalert2'

function Configuration() {
  const user = useOutletContext()

  const [letterheadTop, setLetterheadTop] = useState(null)
  const [letterheadBottom, setLetterheadBottom] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true) // Nuevo estado para manejar el loading

  const [firstName, setFirstName] = useState(user.nombre || '')
  const [lastName, setLastName] = useState(user.ap1 || '')
  const [motherLastName, setMotherLastName] = useState(user.ap2 || '')

  useEffect(() => {
    setLoading(true) // Comienza el loading al hacer la solicitud

    axios
      .get(ROUTES.GET_LETTERHEAD)
      .then((response) => {
        response.data.result.map((img) => {
          if (img.id === 'S') {
            setLetterheadTop(`http://localhost:10001${img.membrete}`)
          }
          if (img.id === 'I') {
            console.log(img.membrete)
            setLetterheadBottom(`http://localhost:10001${img.membrete}`)
          }
        })
      })
      .catch((error) => {
        setError('Error al cargar los Membretes')
      })
      .finally(() => {
        setLoading(false) // Finaliza el loading cuando se recibe la respuesta
      })
  }, [])

  // Handling the form submission for updating user data
  const handleUpdateUser = async (e) => {
    e.preventDefault()

    // Mostrar la alerta de "actualizando..."
    const updatingAlert = Swal.fire({
      title: 'Actualizando...',
      text: 'Por favor espere mientras se actualizan los datos.',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading() // Muestra el icono de carga
      }
    })

    const updatedUserData = {
      firstName: firstName,
      lastName: lastName,
      motherLastName: motherLastName,
      idAdmin: user.idAdmin
    }

    try {
      await axios.post(ROUTES.UPDATE_PERSONAL_DATA, updatedUserData)

      // Cierra la alerta y muestra la alerta de éxito
      updatingAlert.close()
      Swal.fire({
        icon: 'success',
        title: 'Datos actualizados exitosamente'
      })
    } catch (error) {
      console.error('Error actualizando los datos', error)
      updatingAlert.close()
      Swal.fire({
        icon: 'error',
        title: 'Error al actualizar los datos'
      })
    }
  }

  // Handling the form submission for changing password
  const handleChangePassword = async (e) => {
    e.preventDefault()

    const password = e.target.password.value
    const confirmPassword = e.target.confirm_password.value

    if (password !== confirmPassword) {
      Swal.fire({
        icon: 'error',
        title: 'Las contraseñas no coinciden'
      })
      return
    }

    // Mostrar la alerta de "actualizando..."
    const updatingAlert = Swal.fire({
      title: 'Actualizando...',
      text: 'Por favor espere mientras se actualiza la contraseña.',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading() // Muestra el icono de carga
      }
    })

    try {
      await axios.post(ROUTES.UPDATE_PASSWORD, { password: password, idAdmin: user.idAdmin })

      // Cierra la alerta y muestra la alerta de éxito
      updatingAlert.close()
      Swal.fire({
        icon: 'success',
        title: 'Contraseña actualizada exitosamente'
      })
    } catch (error) {
      console.error('Error cambiando la contraseña', error)
      updatingAlert.close()
      Swal.fire({
        icon: 'error',
        title: 'Error al actualizar contraseña'
      })
    }
  }

  const handleLetterheadTopChange = async (e) => {
    const file = e.target.files[0]
    if (file) {
      const formData = new FormData()
      formData.append('letterheadTop', file)

      // Mostrar la alerta de "actualizando..."
      const updatingAlert = Swal.fire({
        title: 'Actualizando...',
        text: 'Por favor espere mientras se actualiza el membrete superior.',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading() // Muestra el icono de carga
        }
      })

      try {
        const response = await axios.post(ROUTES.UPDATE_TOP_LETTERHEAD, formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        })

        if (response.status === 200) {
          updatingAlert.close()
          Swal.fire({
            icon: 'success',
            title: 'Membrete superior actualizado exitosamente'
          })

          const reader = new FileReader()
          reader.onloadend = () => {
            setLetterheadTop(reader.result)
          }
          reader.readAsDataURL(file)
        }
      } catch (error) {
        console.error('Error al subir el membrete superior: ', error)
        updatingAlert.close()
        Swal.fire({
          icon: 'error',
          title: 'Error al subir el membrete superior',
          text: 'Hubo un problema al subir la imagen.'
        })
      }
    }
  }

  const handleLetterheadBottomChange = async (e) => {
    const file = e.target.files[0]
    if (file) {
      const formData = new FormData()
      formData.append('letterheadBottom', file)

      // Mostrar la alerta de "actualizando..."
      const updatingAlert = Swal.fire({
        title: 'Actualizando...',
        text: 'Por favor espere mientras se actualiza el membrete inferior.',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading() // Muestra el icono de carga
        }
      })

      try {
        const response = await axios.post(ROUTES.UPDATE_BOTTOM_LETTERHEAD, formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        })

        if (response.status === 200) {
          updatingAlert.close()
          Swal.fire({
            icon: 'success',
            title: 'Membrete inferior actualizado exitosamente'
          })

          const reader = new FileReader()
          reader.onloadend = () => {
            setLetterheadBottom(reader.result)
          }
          reader.readAsDataURL(file)
        }
      } catch (error) {
        console.error('Error al subir el membrete inferior: ', error)
        updatingAlert.close()
        Swal.fire({
          icon: 'error',
          title: 'Error al subir el membrete inferior',
          text: 'Hubo un problema al subir la imagen.'
        })
      }
    }
  }

  return (
    <div className="sub-menu-container">
      <Title text="Configuración" />

      {loading ? (
        <div className="loader-container">
          <Loader />
        </div>
      ) : (
        <div className="config-container">
          <div className="config-form-container">
            <form className="config-form" onSubmit={handleUpdateUser}>
              <h2>Actualizar Datos</h2>
              <div className="config-form-group">
                <label htmlFor="firstName">Nombre</label>
                <input
                  type="text"
                  id="firstName"
                  name="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)} // Update state here
                  required
                />
              </div>

              <div className="config-form-group">
                <label htmlFor="lastName">Apellido Paterno</label>
                <input
                  type="text"
                  id="lastName"
                  name="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)} // Update state here
                  required
                />
              </div>

              <div className="config-form-group">
                <label htmlFor="motherLastName">Apellido Materno</label>
                <input
                  type="text"
                  id="motherLastName"
                  name="motherLastName"
                  value={motherLastName}
                  onChange={(e) => setMotherLastName(e.target.value)} // Update state here
                  required
                />
              </div>
              <button className="config-form-submit-btn" type="submit">
                Actualizar Datos
              </button>
            </form>

            <form className="config-form" onSubmit={handleChangePassword}>
              <h2>Cambio de contraseña</h2>
              <div className="config-form-group">
                <label htmlFor="password">Nueva Contraseña</label>
                <input type="password" id="password" name="password" required />
              </div>
              <div className="config-form-group">
                <label htmlFor="confirm_password">Confirmar Contraseña</label>
                <input type="password" id="confirm_password" name="confirm_password" required />
              </div>
              <button className="config-form-submit-btn" type="submit">
                Cambiar Contraseña
              </button>
            </form>
          </div>

          <div className="config-images-container">
            <div className="letterhead-container">
              <div className="letterhead-form">
                <h1>Membrete Superior</h1>
                <label htmlFor="letterhead-top">
                  <img src={letterheadTop || './img/banner.png'} alt="Membrete Superior" />
                  {!letterheadTop && (
                    <span>
                      No hay membrete superior configurado <br /> haga click para configurarlo
                    </span>
                  )}
                  <input
                    type="file"
                    name="letterheadTop"
                    id="letterhead-top"
                    accept=".jpg,.jpeg,.png"
                    onChange={handleLetterheadTopChange}
                  />
                </label>
              </div>
            </div>
            <div className="letterhead-container">
              <div className="letterhead-form">
                <h1>Membrete Inferior</h1>
                <label htmlFor="letterhead-bottom">
                  <img src={letterheadBottom || './img/banner.png'} alt="Membrete Inferior" />
                  {!letterheadBottom && (
                    <span>
                      No hay membrete inferior configurado <br /> haga click para configurarlo
                    </span>
                  )}
                  <input
                    type="file"
                    name="letterheadBottom"
                    id="letterhead-bottom"
                    accept=".jpg,.jpeg,.png"
                    onChange={handleLetterheadBottomChange}
                  />
                </label>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Configuration
