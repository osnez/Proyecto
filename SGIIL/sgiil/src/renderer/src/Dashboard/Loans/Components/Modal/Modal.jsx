import React, { useEffect, useState } from 'react';
import './style.css'; // Si decides agregar estilos para el modal
import Icon from '../../../Components/Icon/Icon';
import { faX } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';

// Iconos
import { FaCheckCircle } from "react-icons/fa";
import { IoCloseCircle } from "react-icons/io5";
import Swal from 'sweetalert2';
import { useOutletContext } from 'react-router-dom';
import ROUTES from '../../../../Routes';

function Modal({ loan, closeModal }) {

  const user = useOutletContext();

  const [loanDetail, setLoanDetail] = useState([]);  // Almacenamos la lista de artículos
  const [loading, setLoading] = useState(true);  // Para gestionar el estado de carga
  const [error, setError] = useState(null);  // Para gestionar errores

  //Estados para el segundo modal
  const [showReturnModal, setShowReturnModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null); // Para almacenar el artículo seleccionado
  const [quantityReturned, setQuantityReturned] = useState('');
  const [observations, setObservations] = useState('');

  useEffect(() => {
    if (!loan) return; // Si no hay préstamo seleccionado, no hacer nada

    const fetchLoanDetail = async () => {
      try {
        const response = await axios.post(ROUTES.GET_LOAN_DETAIL, {
          loanId: loan.idPrestamo
        });
        console.log(response.data.result);  // Verifica que la respuesta contiene lo que esperas

        // Si la respuesta contiene una lista de artículos, actualizamos el estado
        setLoanDetail(response.data.result); // Supongo que response.data.result es un array de artículos
      } catch (error) {
        setError('No se pudieron cargar los detalles del préstamo');
      } finally {
        setLoading(false);
      }
    };

    fetchLoanDetail();
  }, [loan]);

  const handleOpenReturnModal = (item) => {
    setSelectedItem(item); // Establece el artículo seleccionado
    setShowReturnModal(true); // Abre el modal de devolución
  };

  const handleCloseReturnModal = () => {
    setShowReturnModal(false); // Cierra el modal de devolución
    setQuantityReturned('')
    setObservations('')

  };

  const handleSubmitReturnForm = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(ROUTES.REGISTER_SANCTION, {
        loanId: loan.idPrestamo,
        enrollment: loan.matricula,
        itemId: selectedItem.idArticulo,
        amount: quantityReturned,
        observation: observations,
      });

      if (response.status === 200) {
        Swal.fire({
          title: "Sanción aplicada!",
          icon: "success"
        });

        // Cerrar el modal de devolución
        handleCloseReturnModal();

        // Eliminar el artículo de la lista si la devolución fue exitosa
        setLoanDetail(prevLoanDetail => prevLoanDetail.filter(item => item.idArticulo !== selectedItem.idArticulo));
      }
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: "Hubo un error al registrar la devolución, intente nuevamente!",
        icon: "error"
      });
    }
  };

  const approveLoan = async () => {
    try {
      const response = await axios.post(ROUTES.APPROVE_LOAN, {
        idLoan: loan.idPrestamo,
        idAdmin: user.idAdmin
      })

      if (response.status === 200) {
        Swal.fire({
          title: "Excelente!",
          text: "El préstamo ha sido aprobado!",
          icon: "success"
        });

        closeModal();
      }
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: "Hubo un error al aprobar, intente nuevamente!",
        icon: "error"
      });
    }
  }

  const rejectLoan = async () => {
    try {
      const response = await axios.post(ROUTES.CANCEL_LOAN, {
        idLoan: loan.idPrestamo,
        idAdmin: user.idAdmin
      })

      if (response.status === 200) {
        Swal.fire({
          title: "Lástima!",
          text: "El préstamo ha sido rechazado!",
          icon: "success"
        });

        closeModal();
      }
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: "Hubo un error al aprobar, intente nuevamente!",
        icon: "error"
      });
    }
  }

  const returnArticle = async (itemId) => {
    try {
      const response = await axios.post(ROUTES.RETURN_LOAN, {
        loanId: loan.idPrestamo,
        itemId
      })

      if (response.status === 200) {
        // Eliminar el artículo de la tabla
        setLoanDetail(prevLoanDetail =>
          prevLoanDetail.filter(item => item.idArticulo !== itemId)
        );
      }
    } catch (error) {
      Swal.fire({
        title: "Error!",
        text: "Hubo un error al devolver el artículo, intente nuevamente!",
        icon: "error"
      });
    }
  }

  if (!loan) return null;  // Si no hay préstamo seleccionado, no mostrar el modal
  if (loading) return <div>Cargando detalle...</div>;
  if (error) return <div>{error}</div>;

  return (
    <div className="modal-loan-overlay">
      <div className="modal-loan-content">
        <button className="modal-loan-close" onClick={closeModal}>
          <Icon css="modal-lab-close" icon={faX} />
        </button>

        <h2>Detalles del Préstamo</h2>
        <div className="loan-user-container">
          <img src={loan.foto} alt="Foto de usuario" className="modal-loan-photo" />
          <div className="loan-user-info">
            <h1><strong>Matrícula:</strong> {loan.matricula}</h1>
            <h2><strong>Nombre:</strong> {loan.nombre} {loan.ap1} {loan.ap2}</h2>
            <p><strong>Estado:</strong> {loan.estado}</p>
          </div>
        </div>

        {/* Tabla con artículos solicitados */}
        <div className="loan-items-table">
          <h3>Artículos Solicitados</h3>
          <div className="loan-table">
            <table>
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Cantidad Solicitada</th>
                  {loan.estado === 'activo' && (
                    <th>Acciones</th>
                  )}
                </tr>
              </thead>
              <tbody>
                {loanDetail && loanDetail.map((item, index) => (
                  <tr key={index}>
                    <td>{item.nombre}</td>
                    <td>{item.CantidadSolicitada}</td>
                    {loan.estado === 'activo' && (
                      <td>
                        <FaCheckCircle
                          className='ok-check'
                          onClick={() => returnArticle(item.idArticulo)}
                        />
                        <IoCloseCircle
                          className='fail-check'
                          onClick={() => handleOpenReturnModal(item)}
                        />
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="loan-actions-container">
          {loan.estado === 'pendiente' && (
            <div className="loan-action-buttons">
              <button className="loan-action-button approve" onClick={approveLoan}>Aprobar Préstamo</button>
              <button className="loan-action-button deny" onClick={rejectLoan}>Denegar Préstamo</button>
            </div>
          )}
          {loan.estado === 'activo' && (
            <button
              className="loan-action-button end"
              disabled={loanDetail.length > 0}
              onClick={() => closeModal()}
            >
              Finalizar Revisión
            </button>
          )}

        </div>

        {/* MODAL PARA INSERTAR SANCION */}
        {showReturnModal && (
          <div className="modal-loan-overlay">
            <div className="modal2-loan-content">
              <button className="modal-loan-close" onClick={handleCloseReturnModal}>
                <Icon css="modal-lab-close" icon={faX} />
              </button>

              <h2>Devolver Artículo</h2>
              <img src="./img/logo.png" alt="Foto del artículo" className="modal-loan-photo" />
              <h1><strong>Nombre:</strong> {selectedItem.nombre}</h1>

              {/* Formulario para cantidad devuelta y observaciones */}
              <form onSubmit={handleSubmitReturnForm}>
                <div className="form-group">
                  <label htmlFor="quantity">Cantidad Devuelta:</label>
                  <input
                    type="number"
                    id="quantity"
                    min={0}
                    max={selectedItem.CantidadSolicitada}
                    value={quantityReturned}
                    onChange={(e) => setQuantityReturned(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="observations">Observaciones:</label>
                  <textarea
                    className='observationInput'
                    type='text'
                    id="observations"
                    value={observations}
                    onChange={(e) => setObservations(e.target.value)}
                    required
                  />
                </div>
                <button type="submit" className="loan-action-button end">Enviar</button>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default Modal;
