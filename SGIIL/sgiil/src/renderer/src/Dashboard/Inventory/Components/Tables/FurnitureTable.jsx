import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import FurnitureForm from '../EditForms/FurnitureForm';
import Loader from "../../../../assets/components/Loader/Loader";
import Modal from "../Modal/Modal";
import ROUTES from "../../../../Routes";

function FurnitureTable({ refresh, searchQuery }) {
  const [furniture, setFurniture] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false); // Estado de carga

  // Función para obtener los muebles desde la API
  const fetchFurniture = () => {
    setLoading(true); // Mostrar el loader antes de la solicitud

    axios.get(ROUTES.GET_FURNITURE)
      .then(response => {
        setFurniture(response.data.result);
      })
      .catch(error => {
        console.error('Error al obtener los datos de los muebles:', error);
      })
      .finally(() => {
        setLoading(false); // Ocultar el loader cuando se termine la solicitud
      });
  };

  useEffect(() => {
    fetchFurniture();
  }, [refresh]);

  const handleEdit = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
    fetchFurniture();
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
        // Eliminar mueble
        axios.post(ROUTES.DELETE_FURNITURE, {
          itemId: item,
        })
          .then(response => {
            // Mostrar alerta de éxito y refrescar la tabla
            Swal.fire({
              icon: 'success',
              title: 'Se eliminó',
              text: 'El mueble ha sido eliminado correctamente',
            });
            fetchFurniture(); // Refrescar la tabla
          })
          .catch(error => {
            // Si ocurre un error, muestra una alerta de error
            Swal.fire({
              icon: 'error',
              title: 'Error al eliminar el mueble',
              text: 'Hubo un problema al eliminar el mueble. Intenta nuevamente.',
            });
          });
      }
    });
  };

  // Filtrar los datos según el searchQuery
  const filteredData = furniture.filter(item =>
    item.nombre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="table-container">
      {loading ? (
        <div className="loader-container">
          <Loader /> 
        </div>
      ) : filteredData.length === 0 ? (
        <p>No hay datos disponibles.</p>
      ) : (
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Color</th>
              <th>Material</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.idArticulo}>
                <td>{item.nombre}</td>
                <td>{item.color}</td>
                <td>{item.material}</td>
                <td>{item.cantidad}</td>
                <td>
                  <button
                    className="edit-button"
                    onClick={() => handleEdit(item)}
                  >
                    Editar
                  </button>
                  <button className="delete-button" onClick={() => handleDelete(item.idArticulo)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {isModalOpen && (
        <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
          <FurnitureForm furniture={selectedItem} onClose={handleCloseModal} />
        </Modal>
      )}
    </div>
  );
}

export default FurnitureTable;
