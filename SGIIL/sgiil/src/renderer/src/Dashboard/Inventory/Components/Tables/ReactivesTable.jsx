import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import ReactiveForm from '../EditForms/ReactiveForm';
import Modal from "../Modal/Modal";
import './style.css'
import ROUTES from "../../../../Routes";
import Loader from "../../../../assets/components/Loader/Loader"

function ReactivesTable({ refresh, searchQuery }) {
  const [reactives, setReactives] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false); // Estado de carga

  // Función para obtener los reactivos desde la API
  const fetchReactives = () => {
    setLoading(true); // Mostrar el loader antes de la solicitud

    axios.get(ROUTES.GET_REACTIVE)
      .then(response => {
        setReactives(response.data.result);
      })
      .catch(error => {
        console.error('Error al obtener los datos de los reactivos:', error);
      })
      .finally(() => {
        setLoading(false); // Ocultar el loader cuando se termine la solicitud
      });
  };

  useEffect(() => {
    fetchReactives();
  }, [refresh]);

  const handleEdit = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
    fetchReactives(); // Refrescar los datos de los reactivos
  };

  const handleDelete = (item) => {
    Swal.fire({
      title: "¿Está seguro?",
      text: "Esta acción no se puede revertir",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Eliminar",
      cancelButtonText: "Cancelar"
    }).then((result) => {
      if (result.isConfirmed) {
        // Eliminar reactivo
        axios.post(ROUTES.DELETE_REACTIVE, {
          itemId: item.idArticulo,
        })
          .then(response => {
            // Mostrar alerta de éxito y refrescar la tabla
            Swal.fire({
              icon: 'success',
              title: 'Eliminado',
              text: 'El artículo de reactivos ha sido eliminado correctamente',
            });
            fetchReactives(); // Refrescar la tabla
          })
          .catch(error => {
            // Si ocurre un error, muestra una alerta de error
            Swal.fire({
              icon: 'error',
              title: 'Error al eliminar el artículo',
              text: 'Hubo un problema al eliminar el artículo. Intenta nuevamente.',
            });
          });
      }
    });
  };

  // Filtrar los datos según el searchQuery
  const filteredData = reactives.filter(item =>
    item.nombre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="table-container">
      {loading ? (
        <div className="loader-container">
          <Loader /> 
        </div>
      ) : filteredData.length === 0 ? (
        <p>No hay datos disponibles.</p> // Mensaje cuando no hay reactivos
      ) : (
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Tipo</th>
              <th>Nivel</th>
              <th>Capacidad</th>
              <th>Unidad de medida</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.idArticulo}>
                <td>{item.nombre}</td>
                <td>{item.tipo}</td>
                <td>{item.nivel}</td>
                <td>{item.capacidad}</td>
                <td>{item.unidad}</td>
                <td>{item.cantidad}</td>
                <td>
                  <button
                    className="edit-button"
                    onClick={() => handleEdit(item)} // Abrir el formulario de edición
                  >
                    Editar
                  </button>
                  <button
                    className="delete-button"
                    onClick={() => handleDelete(item)} // Eliminar artículo de reactivos
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal para editar el reactivo */}
      {isModalOpen && (
        <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
          <ReactiveForm
            reactive={selectedItem}
            onClose={handleCloseModal}
          />
        </Modal>
      )}
    </div>
  );
}

export default ReactivesTable;
