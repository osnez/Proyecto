import React, { useState } from 'react';
import { useOutletContext } from 'react-router-dom';

import axios from 'axios';
import ROUTES from '../../../../Routes';
import Swal from 'sweetalert2';

import Input from '../../../../Components/Input/Input';
import Button from '../../../../Components/Button/Button';

// ICONOS
import { LuImagePlus } from "react-icons/lu";
import { IoClose } from "react-icons/io5";

import './style.css'


function Configuration() {

  const user = useOutletContext();

  // Inicia con la imagen de perfil del usuario
  const [image, setImage] = useState(user.foto);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formType, setFormType] = useState("");
  const [userData, setUserData] = useState({
    firstName: user.nombre,
    lastName: user.ap1,
    motherLastName: user.ap2,
    group: user.grupo,
    career: user.carrera,
    newPassword: "",
    confirmPassword: ""
  });

  const handleOpenModal = (type) => {
    setFormType(type);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData({
      ...userData,
      [name]: value,
    });
  };

  const handleFileChange = async (event) => {
    const file = event.target.files[0];

    if (file) {
      // Verificar el tamaño máximo de 3MB
      if (file.size > 3145728) {
        Swal.fire({
          icon: "error",
          title: "El archivo es demasiado grande",
          text: "El tamaño máximo es 3MB",
        });
        event.target.value = '';
        return;
      }

      // Crear un FormData y agregar el archivo
      const formData = new FormData();
      formData.append('profile-image', file);
      formData.append('enrollment', user.matricula);

      // Hacer la solicitud POST con Axios
      try {
        const response = await axios.post(ROUTES.UPDATE_IMAGE, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        // Si la imagen fue subida exitosamente, obtener la URL
        if (response.status === 200) {
          Swal.fire({
            icon: "success",
            title: "Foto actualizada exitosamente",
            timer: 1500,
            didClose: () => { location.reload(); }
          });
        }
        // Crear una URL para el archivo y actualizar el estado
        const imageUrl = URL.createObjectURL(file);
        setImage(imageUrl);

      } catch (error) {
        console.error("Error al subir la imagen: ", error);
        Swal.fire({
          icon: "error",
          title: "Error al subir la imagen",
          text: "Hubo un problema al subir la imagen a Cloudinary.",
        });
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formType === "updatePersonalData") {

      const response = await axios.post(ROUTES.UPDATE_USER, { enrollment: user.matricula, ...userData });

      if (response.status === 200) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Datos Actualizados",
          showConfirmButton: false,
          timer: 1500,
          didClose: () => { location.reload(); }
        });

        handleCloseModal();
      }

    } else if (formType === "changePassword") {

      if (userData.newPassword !== userData.confirmPassword) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Las contraseñas no coinciden",
        });
        return
      }

      if (userData.newPassword.length < 8) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "La contraseña debe tener al menos 8 caracteres",
        });
        return
      }

      const response = await axios.post(ROUTES.CHANGE_PASSWORD, { enrollment: user.matricula, password: userData.newPassword });

      if (response.status === 200) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Contraseña Actualizada",
          showConfirmButton: false,
          timer: 1500
        });

        handleCloseModal();
      }
    }
  };

  return (
    <div className='main-content-wrapper'>
      <div className="profile-info-container">
        <div className="profile-image-container">
          <img src={image} alt="Foto de perfil" />
          <label htmlFor='profile-image' className='change-image-button'>
            <LuImagePlus />
            <input
              type="file"
              name='profile-image'
              id='profile-image'
              accept=".jpg,.jpeg,.png"
              onChange={handleFileChange}
            />
          </label>
        </div>

        <button className='update-buttons' onClick={() => handleOpenModal("updatePersonalData")}>Actualizar datos personales</button>
        <button className='update-buttons' onClick={() => handleOpenModal("changePassword")}>Cambiar Contraseña</button>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-profile">
          <div className="modal-content-profile">
            <span className="close-profile-button" onClick={handleCloseModal}><IoClose /></span>
            <h2>{formType === "updatePersonalData" ? "Actualizar Datos Personales" : "Cambiar Contraseña"}</h2>
            <form onSubmit={handleSubmit}>
              {formType === "updatePersonalData" ? (
                <>
                  <Input
                    name="firstName"
                    value={userData.firstName}
                    onChange={handleInputChange}
                  />
                  <Input
                    name="lastName"
                    value={userData.lastName}
                    onChange={handleInputChange}
                  />
                  <Input
                    name="motherLastName"
                    value={userData.motherLastName}
                    onChange={handleInputChange}
                  />

                  {user.rol === 'alumno' && (
                    <>
                      <Input
                        name="group"
                        placeholder="Grupo: Ej.1022V"
                        value={userData.group.toLocaleUpperCase()}
                        onChange={handleInputChange}
                      />
                      <div className="select-container">
                        <select
                          name="career"
                          id="career"
                          value={userData.career}
                          onChange={handleInputChange}
                        >
                          <option defaultChecked value="">Selecciona una carrera</option>
                          <option value="Ing. Sistemas Computacionales">Ingeniería en Sistemas Computacionales</option>
                          <option value="Ing. Tecnologías de la Información y Comunicaciones">Ingeniería en Tecnologías de la Información y Comunicaciones</option>
                          <option value="Contador Público">Contador Público</option>
                          <option value="Ing. Logística">Ingeniería en Logística</option>
                          <option value="Ing. Mecatrónica">Ingeniería Mecatrónica</option>
                          <option value="Ing. Gestión Empresarial">Ingeniería en Gestión Empresarial</option>
                          <option value="Ing. Industrial">Ingeniería Industrial</option>
                          <option value="Ing. Administración">Ingeniería en Administración</option>
                          <option value="Ing. Química">Ingeniería Química</option>
                          <option value="Ing. Semiconductores">Ingeniería en Semiconductores</option>
                        </select>
                      </div>
                    </>
                  )}
                </>
              ) : (
                <>
                  <Input
                    placeholder="Nueva Contraseña"
                    name="newPassword"
                    type="password"
                    value={userData.newPassword}
                    onChange={handleInputChange}
                  />
                  <Input
                    placeholder="Confirmar Contraseña"
                    name="confirmPassword"
                    type="password"
                    value={userData.confirmPassword}
                    onChange={handleInputChange}
                  />
                </>
              )}
              <Button type="submit" text={formType === "updatePersonalData" ? "Actualizar" : "Cambiar Contraseña"} />
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Configuration;