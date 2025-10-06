import React, { useState } from 'react'
import Input from "../../Components/Input/Input";
import Button from '../../Components/Button/Button'
import { Link, useNavigate } from "react-router-dom";

import './style.css'
import Swal from 'sweetalert2';
import axios from 'axios';
import ROUTES from '../../Routes';

function Register() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    enrollment: '',
    fullName: '',
    email: '',
    password: ''
  });

  // Manejar los cambios en los inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Manejar el envío del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true)

    try {

      const nameParts = formData.fullName.split(" ");
      let name, ap1, ap2;

      // Verificamos cuántos elementos tiene el array
      if (nameParts.length >= 3) {
        // Si hay al menos tres partes (nombre y dos apellidos)
        name = nameParts.slice(0, nameParts.length - 2).join(" ");
        ap1 = nameParts[nameParts.length - 2];
        ap2 = nameParts[nameParts.length - 1];
      }
      if (nameParts.length === 2) {
        name = nameParts[0];
        ap1 = nameParts[1];
        ap2 = '';
      }
      if (nameParts.length < 2) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Debes ingresar al menos un apellido',
        });
        setLoading(false)
      }

      const response = await axios.post(ROUTES.REGISTER, {
        enrollment: formData.enrollment,
        name,
        ap1,
        ap2,
        email: formData.email,
        password: formData.password
      }, { withCredentials: true });

      if (response.status === 200) {
        navigate('/iniciar-sesion');
        setLoading(false)
      }
    } catch (error) {
      setLoading(false)

      if (error.response && error.response.status === 400) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.response.data.error || 'Datos incorrectos, por favor intente nuevamente.',
        });
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Ha ocurrido un error inesperado, por favor intente de nuevo.',
        });
      }
    }
  };

  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleSubmit}>
        {/* <RoundedLink to="/" icon={faChevronLeft}/> */}
        <img className="logo" src="/img/logo.png" alt="logo" />
        <h1>Registrate</h1>
        <img className="form-image" src="/img/rhino2.png" alt="" />
        <Input
          type="text"
          text="Numero de identificacion"
          placeholder="Matricula: 123456789"
          name="enrollment"
          value={formData.enrollment}
          onChange={handleChange}
        />
        <Input
          type="text"
          text="Nombre Completo"
          placeholder="Nombre: Ejemplo Ejemplo Ejemplo"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
        />
        <Input
          type="text"
          text="Correo Institucional"
          placeholder="Correo Institucional: ejemplo@cuautitlan.tecnm.mx"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
        <Input type="password" text="Contraseña" placeholder="●●●●●●●●●●●"
          name="password"
          value={formData.password}
          onChange={handleChange} />

        <Button type="submit" text="Registrarse" loading={loading} />

        <p>
          ¿Ya tienes cuenta? <Link to="/iniciar-sesion">Inicia Sesion</Link>
        </p>
      </form>
    </div>
  );
}

export default Register