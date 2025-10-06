import React, { useState, useEffect } from 'react';
import Title from "../Components/Title/Title";
import Card from './Components/Card/Card';
import Modal from './Components/Modal/Modal';
import Loader from '../../assets/Components/Loader/Loader';
import axios from 'axios';
import './style.css';
import ROUTES from '../../Routes';

function Assignaments() {
  const [laboratorios, setLaboratorios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalTitle, setModalTitle] = useState("");
  const [labId, setLabId] = useState("");

  // Paginación
  const [currentPage, setCurrentPage] = useState(1);
  const [labsPerPage] = useState(4);
  const [totalLabs, setTotalLabs] = useState(0);

  // Realizamos la solicitud a la API cuando el componente se monta
  useEffect(() => {
    axios.get(ROUTES.GET_LABS)
      .then(response => {
        setLaboratorios(response.data);
        setTotalLabs(response.data.length);
        setLoading(false);
      })
      .catch(error => {
        setError("Error al cargar los laboratorios"); // Manejamos el error
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="loader-container"><Loader /></div>;
  }

  if (error) {
    return <div className='error-text'>{error}</div>;
  }

  // Calcular los laboratorios a mostrar en la página actual
  const indexOfLastLab = currentPage * labsPerPage;
  const indexOfFirstLab = indexOfLastLab - labsPerPage;
  const currentLabs = laboratorios.slice(indexOfFirstLab, indexOfLastLab);

  // Cambiar de página
  const paginate = (pageNumber) => setCurrentPage(pageNumber);

  // Calcular el total de páginas
  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(totalLabs / labsPerPage); i++) {
    pageNumbers.push(i);
  }

  const openModal = (title, id) => {
    setModalTitle(title);
    setLabId(id); // Establecemos el ID del laboratorio
    setIsModalOpen(true); // Abrir el modal
  };

  const closeModal = () => {
    setIsModalOpen(false); // Cerrar el modal
  };

  return (
    <div className="sub-menu-container">
      <Title text="Asignación de laboratorios" />
      <div className="labs-card-container">
        {currentLabs.length > 0 ? (
          currentLabs.map(lab => (
            <Card
              key={lab.idLaboratorio}
              lab={lab}
              onClick={() => openModal(lab.nombre, lab.idLaboratorio)}
            />
          ))
        ) : (
          <div>No se encontraron laboratorios</div>
        )}
      </div>

      {/* Paginación */}
      <div className="pagination-container">
        <ul className="pagination">
          {pageNumbers.map(number => (
            <li
              key={number}
              className={`page-item ${currentPage === number ? 'active' : ''}`}
            >
              <button
                className="page-link"
                onClick={() => paginate(number)}
              >
                {number}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Modal
        isOpen={isModalOpen}
        closeModal={closeModal}
        title={modalTitle}
        labId={labId}
      />
    </div>
  );
}

export default Assignaments;
