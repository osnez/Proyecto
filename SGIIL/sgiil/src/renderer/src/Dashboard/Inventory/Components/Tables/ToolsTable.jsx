import React, { useState, useEffect } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import ToolsForm from '../EditForms/ToolsForm'; // Importar el formulario de herramientas
import Modal from "../Modal/Modal"; // Asegúrate de tener un componente modal para mostrar el formulario
import ROUTES from "../../../../Routes";
import Loader from "../../../../assets/components/Loader/Loader"

function ToolsTable({ refresh, searchQuery }) {
  const [tools, setTools] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(false); // Estado de carga

  // Función para obtener las herramientas desde la API
  const fetchTools = () => {
    setLoading(true); // Mostrar el loader antes de la solicitud

    axios.get(ROUTES.GET_TOOL)
      .then(response => {
        setTools(response.data.result);
      })
      .catch(error => {
        console.error('Error al obtener los datos de las herramientas:', error);
      })
      .finally(() => {
        setLoading(false); // Ocultar el loader cuando se termine la solicitud
      });
  };

  useEffect(() => {
    fetchTools();
  }, [refresh]);

  const handleEdit = (item) => {
    setSelectedItem(item);
    setIsModalOpen(true); // Abrir el modal
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null); // Limpiar la herramienta seleccionada
    fetchTools(); // Refrescar la lista de herramientas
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
        // Eliminar herramienta
        axios.post(ROUTES.DELETE_TOOL, {
          itemId: item.idArticulo,
        })
          .then(response => {
            // Mostrar alerta de éxito y refrescar la tabla
            Swal.fire({
              icon: 'success',
              title: 'Eliminado',
              text: 'La herramienta ha sido eliminada correctamente',
            });
            setTools(prevTools => prevTools.filter(tool => tool.idArticulo !== item.idArticulo)); // Refrescar la tabla
          })
          .catch(error => {
            // Si ocurre un error, muestra una alerta de error
            Swal.fire({
              icon: 'error',
              title: 'Error al eliminar la herramienta',
              text: 'Hubo un problema al eliminar la herramienta. Intenta nuevamente.',
            });
          });
      }
    });
  };

  // Filtrar los datos según el searchQuery
  const filteredData = tools.filter(item =>
    item.nombre.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="table-container">
      {loading ? (
        <div className="loader-container">
          <Loader />
        </div>
      ) : filteredData.length === 0 ? (
        <p>No hay datos disponibles.</p> // Mensaje cuando no hay herramientas
      ) : (
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Marca</th>
              <th>Stock</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((item) => (
              <tr key={item.idArticulo}>
                <td>{item.nombre}</td>
                <td>{item.marca}</td>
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
                    onClick={() => handleDelete(item)} // Eliminar herramienta
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {/* Modal para editar la herramienta */}
      {isModalOpen && (
        <Modal isOpen={isModalOpen} onClose={handleCloseModal}>
          <ToolsForm
            tool={selectedItem}
            onClose={handleCloseModal}
          />
        </Modal>
      )}
    </div>
  );
}

export default ToolsTable;
