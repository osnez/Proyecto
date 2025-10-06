import React, { useState, useEffect } from "react";
import { Doughnut } from "react-chartjs-2"; // Cambiar a Doughnut en lugar de Pie
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  ArcElement, // Necesario para gráficos circulares y de dona
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import "./style.css";
import ROUTES from "../../../../../Routes";

ChartJS.register(
  CategoryScale,
  LinearScale,
  ArcElement, // Registrar ArcElement
  Title,
  Tooltip,
  Legend
);

function DoghnutChart() {
  const [data, setData] = useState({ labels: [], datasets: [] });
  const [noData, setNoData] = useState(false);

  // Arreglo de colores para las secciones de la dona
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
        const response = await axios.get(ROUTES.MOST_REQUESTED);


        if (response.data.mostRequested.length === 0) {
          setNoData(true); // Si no hay datos, cambiamos el estado de noData a true
          setData({ labels: [], datasets: [] }); // Limpiar los datos previos
        } else {
          setNoData(false); // Si hay datos, cambiamos el estado de noData a false

          const labels = response.data.mostRequested.map((item) => item.nombre);
          const values = response.data.mostRequested.map((item) => item.solicitudes);

          // Asignamos un color a cada sección de la dona
          const doughnutColors = response.data.mostRequested.map((_, index) => colors[index % colors.length]);

          setData({
            labels: labels,
            datasets: [
              {
                label: "Solicitudes realizadas",
                data: values,
                backgroundColor: doughnutColors,
                borderColor: doughnutColors.map(color => color.replace("0.6", "1")),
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
  }, []);

  return (
    <div className="doghnut-chart-container">
      {/* Verificación para mostrar el mensaje si no hay datos */}
      {noData ? (
        <p>Aún no se solicita ningún material.</p>
      ) : (
        <div className="doughnut-chart-wrapper">
          <div className="doughnut-chart">
            <Doughnut
              data={data}
              options={{
                plugins: {
                  legend: {
                    position: 'right',
                    labels: {
                      boxWidth: 5,
                      font: {
                        size: 12,
                        weight: 'normal',
                      },
                    },
                  },
                },
                cutout: '55%',
              }}
            />
          </div>
        </div>
      )}

      <h1>Materiales más solicitados</h1>
    </div>
  );
}

export default DoghnutChart;
