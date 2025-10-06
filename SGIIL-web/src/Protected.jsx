import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import axios from 'axios'
import ROUTES from './Routes'
import Loader from "./Components/Loader/Loader"

const ProtectedRoute = () => {
  const [authStatus, setAuthStatus] = useState(null)
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    // Realizar la petición de autenticación con axios
    const checkAuth = async () => {
      try {
        const response = await axios.get(ROUTES.AUTHENTICATED, {
          withCredentials: true,
        });

        if (response.status === 200) {
          setAuthStatus(true);
          setUserData(response.data.user);
        } else {
          setAuthStatus(false);
        }
      } catch (error) {
        setAuthStatus(false);
      }
    }

    checkAuth()
  }, [])

  // Si no se ha cargado el estado de la autenticación, se puede mostrar un loading o similar
  if (authStatus === null) {
    return <div className='loader-container'><Loader /></div>
  }

  // Si no está autenticado, redirige a la raíz
  if (!authStatus) {
    return <Navigate to="/" />
  }

  // Si está autenticado, pasar la información del usuario a las rutas protegidas
  return userData ? <Outlet context={userData} /> : <Navigate to="/" />;
}

export default ProtectedRoute
