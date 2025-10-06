import React, { useState } from 'react';
import Input from "../../Components/Input/Input";
import Button from '../../Components/Button/Button';
import { Link, useNavigate } from "react-router-dom";
import axios from 'axios';
import Swal from 'sweetalert2';
import ROUTES from '../../Routes';

import './style.css';

function Login() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const navigate = useNavigate();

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
    setLoading(true);

    try {
      const response = await axios.post(ROUTES.LOGIN, {
        email: formData.email,
        password: formData.password
      }, { withCredentials: true });

      if (response.status === 200) {
        navigate('/inicio/materiales');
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
    <div className="login-container">
      <form className="login-form" onSubmit={handleSubmit}>
        <img className="form-image" src="/img/rhino2.png" alt="" />
        <div className="group-container">
          <h1>Inicia <br /> Sesión</h1>
          <Input
            type="text"
            text="Correo Institucional"
            placeholder="ejemplo@cuautitlan.tecnm.mx"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          <Input
            type="password"
            text="Contraseña"
            placeholder="●●●●●●●●●●●"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>

        <Button type="submit" text="Ingresar" loading={loading} />
      </form>
      <p>
        ¿No tienes cuenta? <Link to="/registrarse">Crea una</Link>
      </p>
    </div>
  );
}

export default Login;
