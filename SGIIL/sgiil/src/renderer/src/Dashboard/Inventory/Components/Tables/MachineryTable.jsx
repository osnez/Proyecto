import React, { useState, useEffect } from "react";
import axios from 'axios';
import Swal from 'sweetalert2';
import MachineryForm from '../EditForms/MachineryForm';
import Loader from "../../../../assets/components/Loader/Loader"
import Modal from "../Modal/Modal";
import ROUTES from "../../../../Routes";

function MachineryTable({ refresh, searchQuery }) {
  const [machinery, setMachinery] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false); // Estado de carga

  // Función para obtener los datos de maquinaria desde la API
  const fetchMachinery = () => {
    setLoading(true); // Mostrar el loader antes de la solicitud

    axios.get(ROUTES.GET_MACHINERY)
      .then(response => {
        setMachinery(response.data.result);
      })
      .catch(error => {
        console.error('Error al obtener los datos de maquinaria', error);
      })
      .finally(() => {
        setLoading(false); // Ocultar el loader cuando se termine la solicitud
      });
  };

  useEffect(() => {
    fetchMachinery();
  }, [refresh]); // Recargar cuando cambia la variable `refresh`

  const handleEdit = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
    fetchMachinery(); // Refrescar la tabla al cerrar el modal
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
        // Eliminar maquinaria
        axios.post(ROUTES.DELETE_MACHINERY, {
          itemId: item.idArticulo,
        })
          .then(response => {
            // Mostrar alerta de éxito y refrescar la tabla
            Swal.fire({
              icon: 'success',
              title: 'Eliminado',
              text: 'El artículo de maquinaria ha sido eliminado correctamente',
            });
            fetchMachinery(); // Refrescar la tabla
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
  const filteredData = machinery.filter(item =>
    item.nombre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="table-container">
      {loading ? (
        <div className="loader-container">
          <Loader />
        </div>
      ) : filteredData.length === 0 ? (
        <p>No hay datos disponibles.</p> // Mensaje cuando no hay maquinaria
      ) : (
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Marca</th>
              <th>Modelo</th>
              <th>No. Serie</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.idArticulo}>
                <td>{item.nombre}</td>
                <td>{item.marca}</td>
                <td>{item.modelo}</td>
                <td>{item.noSerie}</td>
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
                    onClick={() => handleDelete(item)} // Eliminar artículo de maquinaria
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal para editar la maquinaria */}
      {isModalOpen && (
        <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
          <MachineryForm
            machinery={selectedItem}
            onClose={handleCloseModal}
          />
        </Modal>
      )}
    </div>
  );
}

export default MachineryTable;
