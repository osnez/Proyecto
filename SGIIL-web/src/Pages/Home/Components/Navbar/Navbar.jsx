import React, { useState, useEffect, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';

import axios from "axios"
import Swal from "sweetalert2"
import ROUTES from '../../../../Routes';

// ICONOS
import { MdHomeFilled, MdHistoryEdu } from "react-icons/md";
import { FaUserCog } from "react-icons/fa";
import { LuLogOut } from "react-icons/lu";
import { TiThMenu } from "react-icons/ti";
import { IoMdClose } from "react-icons/io";

import './style.css';

function Navbar() {

  const navigate = useNavigate()

  const [menuActive, setMenuActive] = useState(false);
  const menuRef = useRef(null);

  const toggleMenu = (event) => {
    event.stopPropagation();
    setMenuActive((prevState) => !prevState);
  };


  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuActive(false);
      }
    };

    document.addEventListener('click', handleClickOutside);

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: '¡Te desconectarás de tu cuenta!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, cerrar sesión',
      cancelButtonText: 'Cancelar',
    });

    if (result.isConfirmed) {
      try {
        // Realizar la petición para cerrar sesión
        await axios.get(ROUTES.LOGOUT, { withCredentials: true });
        navigate('/');
      } catch (error) {
        Swal.fire({
          title: 'Error',
          text: 'Hubo un problema al cerrar sesión, intenta nuevamente.',
          icon: 'error',
        });
      }
    }
  };

  return (
    <div className='navbar-container'>
      <span className='drop-down-menu' onClick={toggleMenu}>
        {!menuActive ? (<TiThMenu />) : (<IoMdClose />)}
      </span>

      {/* Menú desplegable */}
      <div
        className={`navbar ${menuActive ? 'active' : ''}`}
        ref={menuRef}
      >
        <NavLink
          to="materiales"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          <MdHomeFilled />
        </NavLink>

        <NavLink
          to="detalle"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          <MdHistoryEdu />
        </NavLink>

        <NavLink
          to="mi-perfil"
          className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
        >
          <FaUserCog />
        </NavLink>

        <button className='logout-button' onClick={handleLogout}>
          <LuLogOut />
        </button>
      </div>
    </div>
  );
}

export default Navbar;
