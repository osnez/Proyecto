import React, { useState, useEffect } from "react";
import { Bar } from "react-chartjs-2";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "./style.css";
import ROUTES from "../../../../../Routes";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function BarChart() {
  const [data, setData] = useState({ labels: [], datasets: [], imagenes: [] });
  const [chartType, setChartType] = useState("reactives");
  const [noData, setNoData] = useState(false); // Estado para controlar la falta de datos

  // Objeto de mapeo para traducir el tipo de gráfico
  const chartTypeMapping = {
    reactives: "Reactivos",
    tools: "Accesorios",
    glassware: "Cristalería",
    furniture: "Muebles",
    machinery: "Maquinas",
  };

  // Arreglo de colores para las barras
  const colors = [
    "rgba(75, 192, 192, 0.6)",
    "rgba(153, 102, 255, 0.6)",
    "rgba(255, 159, 64, 0.6)",
    "rgba(255, 99, 132, 0.6)",
    "rgba(54, 162, 235, 0.6)",
    "rgba(255, 206, 86, 0.6)",
    "rgba(75, 192, 192, 0.6)",
    "rgba(255, 99, 132, 0.6)",
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${ROUTES.GET_BAR_CHART}/${chartType}/5`);

        // Accede a los datos de la respuesta con el chartType dinámico
        const dataForChartType = response.data[chartType];

        if (dataForChartType.length === 0) {
          setNoData(true); // Si no hay datos, cambiamos el estado de noData a true
          setData({ labels: [], datasets: [], imagenes: [] }); // Limpiar los datos previos
        } else {
          setNoData(false); // Si hay datos, cambiamos el estado de noData a false

          const labels = dataForChartType.map((item) => item.nombre);
          const values = dataForChartType.map((item) => item.cantidad);

          // Asignamos un color a cada barra
          const barColors = dataForChartType.map((_, index) => colors[index % colors.length]);

          setData({
            labels: labels,
            datasets: [
              {
                label: "Disponibles",
                data: values,
                backgroundColor: barColors,
                borderColor: barColors.map(color => color.replace("0.6", "1")), // Ajustar el color de borde
                borderWidth: 1,
              },
            ],
          });
        }
      } catch (error) {
        console.error(error);
        setNoData(true); // Si ocurre un error en la consulta, también mostramos el mensaje de "No hay datos"
      }
    };

    fetchData();
  }, [chartType]);

  return (
    <div className="chart-container">
      <h1>
        Últimos 5 <br />
        {chartTypeMapping[chartType]} agregados.
      </h1>

      {/* Verificación para mostrar el mensaje si no hay datos */}
      {noData ? (
        <p>No hay datos disponibles para este tipo de inventario.</p>
      ) : (
        <div className="chart-wrapper">
          <div className="chart">
            <Bar data={data} />
          </div>
        </div>
      )}

      <div className="radio-button-container">
        {/* Radio buttons */}
        <div className="radio-button">
          <input
            type="radio"
            className="radio-button__input"
            id="radio1"
            name="radio-group"
            value="reactives"
            checked={chartType === "reactives"}
            onChange={() => setChartType("reactives")}
          />
          <label className="radio-button__label" htmlFor="radio1">
            <span className="radio-button__custom"></span>
            Reactivos
          </label>
        </div>

        <div className="radio-button">
          <input
            type="radio"
            className="radio-button__input"
            id="radio2"
            name="radio-group"
            value="tools"
            checked={chartType === "tools"}
            onChange={() => setChartType("tools")}
          />
          <label className="radio-button__label" htmlFor="radio2">
            <span className="radio-button__custom"></span>
            Accesorios
          </label>
        </div>

        <div className="radio-button">
          <input
            type="radio"
            className="radio-button__input"
            id="radio3"
            name="radio-group"
            value="glassware"
            checked={chartType === "glassware"}
            onChange={() => setChartType("glassware")}
          />
          <label className="radio-button__label" htmlFor="radio3">
            <span className="radio-button__custom"></span>
            Cristalería
          </label>
        </div>

        <div className="radio-button">
          <input
            type="radio"
            className="radio-button__input"
            id="radio4"
            name="radio-group"
            value="furniture"
            checked={chartType === "furniture"}
            onChange={() => setChartType("furniture")}
          />
          <label className="radio-button__label" htmlFor="radio4">
            <span className="radio-button__custom"></span>
            Muebles
          </label>
        </div>

        <div className="radio-button">
          <input
            type="radio"
            className="radio-button__input"
            id="radio5"
            name="radio-group"
            value="machinery"
            checked={chartType === "machinery"}
            onChange={() => setChartType("machinery")}
          />
          <label className="radio-button__label" htmlFor="radio5">
            <span className="radio-button__custom"></span>
            Maquinaria
          </label>
        </div>
      </div>
    </div>
  );
}

export default BarChart;
