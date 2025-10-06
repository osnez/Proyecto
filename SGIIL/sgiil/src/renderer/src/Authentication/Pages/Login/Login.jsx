import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import Input from '../../Components/Input/Input';
import Button from '../../Components/Button/Button';
import axios from 'axios';
import '../style.css';
import Swal from 'sweetalert2';
import ROUTES from "../../../Routes"

function Login() {

  const navigate = useNavigate();

  const [idAdmin, setIdAdmin] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Función para manejar el submit del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    const userData = {
      idAdmin,
      password,
    };

    try {
      const response = await axios.post(ROUTES.LOGIN, userData, { withCredentials: true });
      navigate('/home/summary');
    } catch (error) {
      console.log(error)
      if (error.response && error.response.status === 400) {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: error.response.data.error || 'Datos incorrectos, por favor intente nuevamente.',
        });
        setLoading(false)
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Ha ocurrido un error inesperado, por favor intente de nuevo.',
        });
        setLoading(false)
      }
    }
  };

  return (
    <div className='login-container'>
      <div className="inner">
        <form className='login-form' onSubmit={handleSubmit}>
          <h1>Inicia <br /> Sesión</h1>

          <Input
            type="text"
            text="Número de empleado"
            name="idAdmin"
            value={idAdmin}
            maxLength={4}
            onChange={(e) => setIdAdmin(e.target.value)}
          />

          <Input
            type="password"
            text="Contraseña"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            text="Ingresar"
            type="submit"
            disabled={loading}
            loading={loading} />
          <p>
            ¿No tienes cuenta? <Link to="/registrarse" disabled={loading}>Crea una</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
