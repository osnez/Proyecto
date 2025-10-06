import React, { useEffect, useState } from 'react';
import Title from '../Components/Title/Title';
import './style.css';
import Card from './Components/Card/Card';
import SearchBar from './Components/SearchBar/SearchBar';
import Modal from './Components/Modal/Modal';
import Loader from "../../assets/Components/Loader/Loader";
import axios from 'axios';
import Swal from 'sweetalert2';
import { format } from 'date-fns'
import ROUTES from '../../Routes';

function Loans() {
  const [activeSection, setActiveSection] = useState('Entrantes');
  const [loans, setLoans] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLoan, setSelectedLoan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [sanctionedUsers, setSanctionedUsers] = useState([]);

  // Función para obtener los datos de la API de préstamos
  const fetchLoans = async () => {
    try {
      const response = await axios.get(ROUTES.GET_LOAN);
      setLoans(response.data.loans);
      setLoading(false);
    } catch (err) {
      setError('Error al cargar los préstamos');
      setLoading(false);
    }
  };

  // Función para obtener los usuarios sancionados
  const fetchSanctionedUsers = async () => {
    try {
      const response = await axios.get(ROUTES.GET_SANCTION);
      setSanctionedUsers(response.data.result); // Guardamos solo los usuarios sancionados en el estado
    } catch (err) {
      console.error('Error al cargar los usuarios sancionados', err);
    }
  };

  useEffect(() => {
    fetchLoans(); // Cargar los préstamos cuando se monta el componente
    fetchSanctionedUsers(); // Cargar los usuarios sancionados cuando se monta el componente

    const poolInterval = setInterval(() => {
      fetchLoans()
    }, 10000)

    return () => { clearInterval(poolInterval) }
  }, []);

  // Filtrar préstamos según la matrícula y estado
  const sectionToStateMap = {
    'Entrantes': 'pendiente',
    'Aprobados': 'activo',
    'Devueltos': 'devuelto',
    'Rechazados': 'rechazado'
  };

  const filteredLoans = loans.filter((loan) => {
    const matricula = loan.matricula.toLowerCase();
    const query = searchQuery.toLowerCase();
    const matchesSearch = matricula.includes(query);
    const matchesSection = loan.estado === sectionToStateMap[activeSection];
    return matchesSearch && matchesSection;
  });

  // Función para manejar el clic en una tarjeta
  const handleCardClick = (loan) => {
    setSelectedLoan(loan);
  };

  // Función para manejar la apertura del modal de "Remover Sanción"
  const handleRemoveSanctionClick = () => {
    setShowRemoveModal(true);
  };

  // Función para cerrar el modal
  const closeModal = () => {
    setSelectedLoan(null);
    setShowRemoveModal(false);
    fetchLoans();
    fetchSanctionedUsers();
  };

  // Función para eliminar sanción
  const removeSanction = async (userId, itemId) => {
    try {

      Swal.fire({
        title: "¿Está seguro?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Quitar sanción!"
      }).then(async (result) => {
        if (result.isConfirmed) {
          const response = await axios.post(ROUTES.DELETE_SANCTION, {
            enrollment: userId,
            itemId: itemId,
          });

          if (response.status === 200) {
            // Aquí eliminamos el usuario de la lista de sancionados en el estado
            setSanctionedUsers((prevUsers) => prevUsers.filter(user => user.matricula !== userId));
          }
        }
      });

    } catch (err) {
      console.error('Error al eliminar la sanción', err);
    }
  };

  // Mostrar carga o error si aplica
  if (loading) {
    return (
      <div className="loader-container">
        <Loader />
      </div>
    );
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className='sub-menu-container'>
      <Title text="Préstamo de material" />
      <SearchBar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      <div className="section-bar">
        <div className="section-options">
          <div className="buttons-selection">
            {['Entrantes', 'Aprobados', 'Devueltos', 'Rechazados'].map((section) => (
              <button
                key={section}
                className={activeSection === section ? 'active' : ''}
                onClick={() => setActiveSection(section)}
              >
                {section}
              </button>
            ))}
          </div>
        </div>
        <button className='register-item-button' onClick={handleRemoveSanctionClick}>Remover Sanción</button>
      </div>

      <div className="loan-cards-container">
        {filteredLoans.length > 0 ? (
          <>
            {filteredLoans.map((loan) => (
              <Card
                key={loan.idPrestamo}
                name={loan.nombre}
                ap1={loan.ap1}
                ap2={loan.ap2}
                enrollment={loan.matricula}
                image={loan.foto}
                onClick={() => handleCardClick(loan)}
              />
            ))}
          </>
        ) : (
          <p className='loan-error'>NO HAY PRESTAMOS {activeSection} DISPONIBLES</p>
        )}
      </div>

      <Modal loan={selectedLoan} closeModal={closeModal} />

      {showRemoveModal && (
        <div className="remove-sancion-modal">
          <div className="sanction-modal-content">
            <h2>Remover Sanción</h2>
            <div className="sanctioned-cards-container">
              {sanctionedUsers.map((user) => (
                <div key={user.matricula} className="sanctioned-card">
                  <img src={user.foto} alt="foto de usuario" />
                  <h1>{user.matricula} {user.nombre} {user.ap1} {user.ap2}</h1>
                  <h2>Fecha de Sancion {format(user.fecha, 'dd/MM/yyyy - HH:mm')}</h2>
                  <p>Material: {user.material}</p>
                  <p>Detalle: {user.observacion}</p>
                  <button onClick={() => removeSanction(user.matricula, user.idArticulo)}
                    className='delete-sanction-button'>Eliminar Sanción</button>
                </div>
              ))}
            </div>
            <button onClick={closeModal} className='close-modal-button'>X</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Loans;
