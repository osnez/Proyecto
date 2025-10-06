import React, { useEffect, useState } from 'react';
import Title from '../Components/Title/Title';
import Card from './Components/Card/Card';
import Bitacora from './Components/PDF/Bitacora';
import SanctionList from './Components/PDF/SanctionList';
import LoanHistory from './Components/PDF/LoanHistory';
import Loader from "../../assets/components/Loader/Loader"
import { format } from "date-fns";
import './style.css';
import ROUTES from '../../Routes';
import axios from 'axios';

function Documents() {
  const [configured, setConfigured] = useState(false);
  const [loading, setLoading] = useState(true);  // Nuevo estado para el loading
  const date = new Date();

  useEffect(() => {
    // Establecer el loading en true al iniciar la consulta
    setLoading(true);

    axios.get(ROUTES.GET_LETTERHEAD)
      .then(response => {
        if (response.data.result.length > 1) {
          setConfigured(true);
        }
      })
      .catch(error => {
        console.error("Error loading letterheads", error);
      })
      .finally(() => {
        // Después de obtener la respuesta, setea loading a false
        setLoading(false);
      });
  }, []);

  return (
    <div className="sub-menu-container">
      <Title text="Generar Documentos" />

      {/* Si está cargando, muestra el loader */}
      {loading ? (
        <div className="loader-container">
          <Loader />
        </div>
      ) : (
        // Si ya no está cargando, muestra los documentos
        !configured ? (
          <p className='config-error'>CONFIGURE LOS MEMBRETES ANTES DE GENERAR UN DOCUMENTO</p>
        ) : (
          <div className="document-card-container">
            <Card
              document={<Bitacora />}
              filename={`Bitacora  ${format(date, "dd-MM-yyyy")}.pdf`}
              src="./img/bitacora.jpg"
              text="Bitácora de uso de laboratorios"
            />
            <Card
              document={<SanctionList />}
              filename={`Lista de Adeudos  ${format(date, "dd-MM-yyyy")}.pdf`}
              src="./img/sanciones.jpg"
              text="Lista de sanciones"
            />
            <Card
              document={<LoanHistory />}
              filename={`Historial de Prestamos  ${format(date, "dd-MM-yyyy")}.pdf`}
              src="./img/prestamo.jpg"
              text="Historial de préstamos"
            />
          </div>
        )
      )}
    </div>
  );
}

export default Documents;
