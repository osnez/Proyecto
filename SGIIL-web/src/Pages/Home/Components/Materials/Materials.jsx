import React, { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom';

import axios from 'axios'
import Swal from 'sweetalert2';
import ROUTES from '../../../../Routes';

import Card from './Components/Card/Card'
import Filters from './Components/Filters/Filters'
import SearchBar from "./Components/SearchBar/SearchBar"
import './style.css'

// ICONOS
import { IoMdClose } from "react-icons/io";
import { FaShoppingBasket, FaFilter } from "react-icons/fa";
import { MdClose } from "react-icons/md";

function Materials() {

  // Para hacer uso de los datos del usuario autenticado
  const user = useOutletContext();

  console.log(user)

  const [filteredData, setFilteredData] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);


  // Cargar datos iniciales (todo el inventario)
  useEffect(() => {
    fetchData(ROUTES.INVENTORY);

    // // Pooling de peticiones para actualizar los clientes
    // const intervalId = setInterval(() => {
    //   fetchData(ROUTES.INVENTORY);
    // }, 10000);

    // // Limpiar el intervalo cuando el componente se desmonte
    // return () => clearInterval(intervalId);
  }, []);

  // Función para cargar datos desde una URL
  const fetchData = async (url) => {
    try {
      const response = await axios.get(url);
      setFilteredData(response.data.result);
    } catch (error) {
      console.error('Error al cargar datos:', error);
      setFilteredData([]);
    }
  };

  // Manejar cambios en los filtros
  const handleFilterChange = (category) => {
    const categoryRouteMap = {
      Reactivos: ROUTES.REACTIVES,
      Cristaleria: ROUTES.GLASSWARE,
      Herramientas: ROUTES.TOOLS,
      Todo: ROUTES.INVENTORY,
    };

    const selectedRoute = categoryRouteMap[category];
    if (selectedRoute) {
      fetchData(selectedRoute);
    }
  };

  // Filtrar por nombre
  const handleSearch = (searchTerm) => {
    if (searchTerm === '') {
      fetchData(ROUTES.INVENTORY); // Si no hay búsqueda, muestra todo
    } else {
      const filteredResults = filteredData.filter((material) =>
        material.nombre.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredData(filteredResults);
    }
  };

  // Agregar material al carrito
  const addToRequest = (material) => {
    const existingItem = cart.find((item) => item.idArticulo === material.idArticulo);

    if (!existingItem) {
      setCart([...cart, { ...material, quantity: 1 }]);
    }
  };

  // Incrementar la cantidad de un material
  const incrementQuantity = (idArticulo, e) => {
    e.stopPropagation(); // Evita que el evento cierre el modal
    setCart(cart.map((item) => {
      if (item.idArticulo === idArticulo && item.quantity < item.cantidad) {
        return { ...item, quantity: item.quantity + 1 };
      }
      return item;
    }));
  };

  // Decrementar la cantidad de un material
  const decrementQuantity = (idArticulo, e) => {
    e.stopPropagation(); // Evita que el evento cierre el modal
    setCart(cart.map((item) => {
      if (item.idArticulo === idArticulo && item.quantity > 1) {
        return { ...item, quantity: item.quantity - 1 };
      }
      return item;
    }));
  };

  // Eliminar material del carrito
  const removeFromRequest = (idArticulo) => {
    setCart(cart.filter((item) => item.idArticulo !== idArticulo));
  };

  //solicitar prestamo
  const RequestLoan = async () => {
    try {
      const loanRequest = {
        enrollment: user?.matricula,
        articles: cart.map(({ idArticulo, quantity }) => ({
          idArticulo,
          cantidadSolicitada: quantity,
        })),
      };
      const response = await axios.post(ROUTES.REGISTER_LOAN, loanRequest);

      if (response.status === 200) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Solicitud realizada con éxito",
          showConfirmButton: false,
          timer: 1500,
          didClose: () => { fetchData(selectedRoute) }
        });
        setCart([]);
      }
    } catch (error) {
      console.error("Error al registrar el préstamo:", error.response || error.message);
    }
  };


  // Calcular el número total de items en el carrito
  const totalItemsInCart = cart.length;


  return (
    <div className="main-content-wrapper">
      {user.grupo === '' && user.carrera === '' && user.rol === 'alumno' ? (
        <p className="error-group">POR FAVOR CONFIGURE SU GRUPO Y CARRERA ANTES DE CONTINUAR</p>
      ) : (
        <>
          <div className="main-content-banner">
            <img src="/img/rhino.png" alt="RhinoLabs" />
            <h1>Bienvenido a RinoLabs <br /> <strong>{user.nombre}</strong></h1>
            <button className='open-filter-button' onClick={() => setIsFilterModalOpen(true)} >
              <FaFilter />
            </button>
            <button className="open-cart-button" onClick={() => setIsCartOpen(true)}>
              <FaShoppingBasket />
              {totalItemsInCart > 0 && (
                <span className="cart-item-count">{totalItemsInCart}</span>
              )}
            </button>
          </div>

          <div className="filters-section">
            <Filters onFilterChange={handleFilterChange} />
            <SearchBar onSearch={handleSearch} />
          </div>

          <div className="cards-container">
            <div className="cards-wrapper">
              {filteredData.length > 0 ? (
                filteredData.map((item) => (
                  <Card
                    key={item.idArticulo}
                    material={item}
                    onAddToCart={() => addToRequest(item)}
                  />
                ))
              ) : (
                <p>No hay materiales disponibles</p>
              )}
            </div>
          </div>

          {/* ==========================> Modal del carrito */}
          {isCartOpen && (
            <div className="cart-overlay" onClick={() => setIsCartOpen(false)}>
              <div className="cart" onClick={(e) => e.stopPropagation()}>
                <button className="close-cart-btn" onClick={() => setIsCartOpen(false)}>
                  <MdClose />
                </button>
                <h2>Materiales para solicitud</h2>
                <ul>
                  {cart.map((item) => (
                    <li key={item.idArticulo}>
                      <div className="cart-item">
                        <div className="item-left">
                          <img src="/img/logo-tesci.png" alt={item.nombre} className="cart-item-image" />
                          <p className="item-name-left">{item.nombre}</p>
                        </div>
                        <div className="item-center">
                          <p className="item-available">Disponible: {item.cantidad}</p>
                          <div className="quantity-controls">
                            <button onClick={(e) => decrementQuantity(item.idArticulo, e)}>-</button>
                            <span>{item.quantity}</span>
                            <button
                              onClick={(e) => incrementQuantity(item.idArticulo, e)}
                              disabled={item.quantity >= item.cantidad}
                            >
                              +
                            </button>
                          </div>
                        </div>
                        <div className="item-right">
                          <button onClick={() => removeFromRequest(item.idArticulo)}>Eliminar</button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                {cart.length > 0 ? (
                  <button className="request-button" onClick={() => RequestLoan()}>
                    Solicitar materiales
                  </button>
                ) : (
                  <p className="error-cart">El carrito está vacío</p>
                )}
              </div>
            </div>
          )}

          {/* =======================> MODAL PARA FILTROS */}

          {isFilterModalOpen && (
            <div className="filter-overlay" onClick={() => setIsFilterModalOpen(false)}>
              <div className="filter-modal" onClick={(e) => e.stopPropagation()}>
                <button className="close-filter-btn" onClick={() => setIsFilterModalOpen(false)}>
                  <IoMdClose />
                </button>
                <h2>Filtrar por:</h2>
                <SearchBar onSearch={handleSearch} />
                <Filters onFilterChange={handleFilterChange} />
              </div>
            </div>
          )}
        </>
      )}

    </div>
  )
}

export default Materials