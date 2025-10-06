import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import Input from '../../Components/Input/Input';
import Button from '../../Components/Button/Button.jsx';
import axios from 'axios';
import '../style.css';
import Swal from 'sweetalert2';
import ROUTES from "../../../Routes"

function Register() {

  const navigate = useNavigate();

  const [idAdmin, setIdAdmin] = useState('');
  const [name, setName] = useState('');
  const [ap1, setAp1] = useState('');
  const [ap2, setAp2] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Función para manejar el submit del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true)

    const userData = {
      idAdmin,
      name,
      ap1,
      ap2,
      password,
    };

    try {
      const response = await axios.post(ROUTES.REGISTER, userData, { withCredentials: true });
      console.log(response)
      navigate('/');
      setLoading(false)
    } catch (error) {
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
        <form className='register-form' onSubmit={handleSubmit}>
          <h1>Crea <br /> una Cuenta</h1>

          <Input
            type="text"
            text="Número de empleado"
            name="idAdmin"
            value={idAdmin}
            onChange={(e) => setIdAdmin(e.target.value)}
          />
          <Input
            type="text"
            text="Nombre"
            name="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <Input
            type="text"
            text="Apellido Paterno"
            name="ap1"
            value={ap1}
            onChange={(e) => setAp1(e.target.value)}
          />
          <Input
            type="text"
            text="Apellido Materno"
            name="ap2"
            value={ap2}
            onChange={(e) => setAp2(e.target.value)}
          />

          <Input
            type="password"
            text="Contraseña"
            name="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button
            text="Registrarse"
            type="submit"
            disabled={loading}
            loading={loading} />

          <p>
            ¿Ya tienes cuenta? <Link to="/" disabled={loading}>Inicia Sesión</Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Register;
