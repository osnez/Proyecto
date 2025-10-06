import React, { useEffect, useState } from 'react';
import Title from '../Components/Title/Title';
import Card from './Components/Card/Card';
import BarChart from './Components/Charts/BarChart/BarChart';
import DoghnutChart from './Components/Charts/DoghnutChart/DoghnutChart';
import Loader from "../../assets/Components/Loader/Loader"
import './style.css';
import axios from 'axios';
import ROUTES from '../../Routes';

function Summary() {
  const [reactives, setReactives] = useState();
  const [glassware, setGlassware] = useState();
  const [tools, setTools] = useState();
  const [machinery, setMachinery] = useState();
  const [furniture, setFurniture] = useState();
  const [sanctions, setSanctions] = useState();
  const [loading, setLoading] = useState(true);

  // Obtener total de reactivos
  useEffect(() => {
    axios.get(ROUTES.COUNT_REACTIVES)
      .then(response => {
        setReactives(response.data.total);
      })
      .catch(error => {
        console.error('Error al contar los reactivos');
      });
  }, []);

  // Obtener total de cristalería
  useEffect(() => {
    axios.get(ROUTES.COUNT_GLASSWARE)
      .then(response => {
        setGlassware(response.data.total || 0);
      })
      .catch(error => {
        console.error('Error al contar la cristalería');
      });
  }, []);

  // Obtener total de herramientas
  useEffect(() => {
    axios.get(ROUTES.COUNT_TOOLS)
      .then(response => {
        setTools(response.data.total || 0);
      })
      .catch(error => {
        console.error('Error al contar los accesorios');
      });
  }, []);

  // Obtener total de maquinaria
  useEffect(() => {
    axios.get(ROUTES.COUNT_MACHINERY)
      .then(response => {
        setMachinery(response.data.total || 0);
      })
      .catch(error => {
        console.error('Error al contar la maquinaria');
      });
  }, []);

  // Obtener total de muebles
  useEffect(() => {
    axios.get(ROUTES.COUNT_FURNITURE)
      .then(response => {
        setFurniture(response.data.total || 0);
      })
      .catch(error => {
        console.error('Error al contar los muebles');
      });
  }, []);

  // Obtener total de sanciones
  useEffect(() => {
    axios.get(ROUTES.COUNT_SANCTIONS)
      .then(response => {
        setSanctions(response.data.result.total || 0);
      })
      .catch(error => {
        console.error('Error al contar los muebles');
      });
  }, []);

  // Verificar si todos los datos han sido cargados
  useEffect(() => {
    if (reactives !== undefined &&
      glassware !== undefined &&
      tools !== undefined &&
      machinery !== undefined &&
      furniture !== undefined &&
      sanctions !== undefined) {

      setLoading(false);
    }

  }, [reactives, glassware, tools, machinery, furniture, sanctions]);

  // Si aún estamos cargando los datos, mostrar el loader
  if (loading) {
    return (
      <div className="loader-container">
        <Loader />
      </div>
    );
  }

  return (
    <div className='sub-menu-container'>
      <Title text="Resumen de actividad" />

      <div className="card-grid-container">
        <Card css="charts">
          <BarChart />
        </Card>

        <div className="details">
          <div className="card-detail-container">
            <Card css="card-detail">
              <h1>Total de <br /> reactivos</h1>
              <h2>{reactives}</h2>
            </Card>
            <Card css="card-detail">
              <h1>Total de <br /> cristalería</h1>
              <h2>{glassware}</h2>
            </Card>
            <Card css="card-detail">
              <h1>Total de <br /> herramientas</h1>
              <h2>{tools}</h2>
            </Card>
          </div>
          <Card css="card-detail">
            <h1>Total de <br /> máquinas</h1>
            <h2>{machinery}</h2>
          </Card>
          <Card css="card-detail">
            <h1>Total de <br /> muebles</h1>
            <h2>{furniture}</h2>
          </Card>
        </div>

        <div className="cards">
          <Card css="pie-chart">
            <DoghnutChart />
          </Card>
          <Card css="sanctions">
            <h1>Total de alumnos <br /> sancionados</h1>
            <h2>{sanctions}</h2>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Summary;
