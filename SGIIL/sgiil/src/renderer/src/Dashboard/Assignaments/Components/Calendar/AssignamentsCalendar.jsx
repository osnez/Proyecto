import React, { useCallback, useEffect, useMemo, useState } from 'react'

// Imports para calendario
import { Calendar, Views, dayjsLocalizer } from "react-big-calendar";
import withDragAndDrop from "react-big-calendar/lib/addons/dragAndDrop";
import "react-big-calendar/lib/addons/dragAndDrop/styles.css";
import "react-big-calendar/lib/css/react-big-calendar.css";

const DragAndDropCalendar = withDragAndDrop(Calendar)

// Localizador

import dayjs from "dayjs";
import "dayjs/locale/es-mx";
dayjs.locale("es-mx");
import { format } from 'date-fns';

const localizer = dayjsLocalizer(dayjs)


// Slider de usuarios
import Slider from "react-slick";
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';


import axios from 'axios';
import './style.css'
import Swal from 'sweetalert2';
import ROUTES from '../../../../Routes';

function AssignamentsCalendar({ closeModal, labId }) {

  const [teachers, setTeachers] = useState([]);
  const [error, setError] = useState("")

  // Obtener la lista de profesores
  useEffect(() => {
    axios.get(ROUTES.GET_TEACHERS)
      .then(response => {
        setTeachers(response.data.teachers);
      })
      .catch(error => {
        setError("Error al cargar los docentes");
      });
  }, []);

  // Obtener las asignaciones del laboratorio
  useEffect(() => {
    // Realizar la solicitud POST
    axios.get(ROUTES.GET_ASSIGNS, { params: { labId } })
      .then(response => {

        if (!response.data.assigns || response.data.assigns.length === 0) return;

        // Convertir start y end a fechas
        const updatedAssigns = response.data.assigns.map(assign => {
          // Convertir start y end a fecha
          const startDate = new Date(assign.start);
          const endDate = new Date(assign.end);

          // Verificar si las fechas son válidas
          if (isNaN(startDate)) {
            console.error('Fecha de inicio no válida para la asignación', assign);
          }
          if (isNaN(endDate)) {
            console.error('Fecha de fin no válida para la asignación', assign);
          }

          return {
            ...assign,
            start: startDate,
            end: endDate
          };
        });

        // Aquí puedes actualizar el estado si es necesario
        setEvents(updatedAssigns);
      })
      .catch(error => {
        console.error("Hubo un error al obtener los datos", error);
      });
  }, []);

  //#region PROPIEDADES DE SLIDER

  const sliderSettings = {
    draggable: false,
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          infinite: true,
          dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  //#endregion

  //#region PROPIEDADES DEL CALENDARIO

  const defaultDate = useMemo(() => new Date(2025, 0, 6), []);

  const calendarProps = {
    defaultDate: defaultDate,
    defaultView: Views.WEEK,
    localizer: localizer,
    resizable: true,
    step: "60",
    timeslots: "1",
    toolbar: false,
    min: new Date(2025, 0, 6, 7, 0),
    max: new Date(2025, 0, 6, 22, 0)
  }

  const dayCellClass = useCallback((date) => {
    const dayOfWeek = dayjs(date).day();
    if (dayOfWeek === 6 || dayOfWeek === 0) {
      return "hidden-day";
    }
    return "";
  }, []);

  //#endregion

  //#region EVENTOS DEL CALENDARIO

  // hooks
  const [events, setEvents] = useState([]); // TODO: Solicitar datos asignados a la api y mostrarlos en el hook inicial
  const [draggedEvent, setDraggedEvent] = useState(null);
  const [counters, setCounters] = useState({ User: 0 });

  // Mueve la asignacion a otro horario
  const moveEvent = useCallback(
    ({ event, start, end }) => {
      setEvents((prev) => {
        return prev.map((ev) =>
          ev.id === event.id ? { ...ev, start, end } : ev
        );
      });
    },
    [setEvents]
  );

  // Escala la asignacion a mas horas
  const resizeEvent = useCallback(
    ({ event, start, end }) => {
      setEvents((prev) => {
        return prev.map((ev) =>
          ev.id === event.id ? { ...ev, start, end } : ev
        );
      });
    },
    [setEvents]
  );

  const releaseEvent = useCallback((id) => {
    // Mostrar la alerta de confirmación antes de eliminar el evento
    Swal.fire({
      title: '¿Estás seguro?',
      text: "¡No podrás revertir esta acción!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Sí, eliminarlo',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .post(ROUTES.DELETE_ASSIGN, { id })
          .then((response) => {
            // Actualizar el estado local para eliminar el evento
            setEvents((prev) => prev.filter((event) => event.id !== id));
          })
          .catch((error) => {
            console.error('Error al eliminar el evento', error);
            // Mostrar una notificación de error
            Swal.fire({
              icon: 'error',
              title: 'Oops...',
              text: 'Hubo un problema al eliminar el evento',
            });
          });
      }
    });
  }, [setEvents]);

  const handleDragStart = useCallback((event) => {
    setDraggedEvent({
      name: event.target.dataset.nombre,
      ap1: event.target.dataset.ap1,
      ap2: event.target.dataset.ap2,
      matricula: event.target.dataset.matricula,
      idLaboratorio: labId,
      img: event.target.dataset.img,
    });
  }, []);

  const dragFromOutsideItem = useCallback(
    () => { draggedEvent },
    [draggedEvent]
  );

  const newEvent = useCallback(
    (event) => {
      setEvents((prev) => {
        const idList = prev.map((item) => item.id);
        const newId = idList.length === 0 ? 1 : Math.max(...idList) + 1; // Verificar si idList está vacío
        return [...prev, { ...event, id: newId }];
      });
    },
    [setEvents]
  );

  const onDropFromOutside = useCallback(
    ({ start, end }) => {
      if (!draggedEvent || draggedEvent === "undroppable") {
        setDraggedEvent(null);
        return;
      }

      const { name, ap1, ap2, matricula, idLaboratorio, img } = draggedEvent;

      const event = {
        title: `${name} ${ap1} ${ap2}`,
        start,
        end,
        matricula,
        idLaboratorio,
        img,
      };

      setDraggedEvent(null);

      setCounters((prev) => {
        const { [name]: count } = prev;
        return {
          ...prev,
          [name]: count + 1,
        };
      });

      // Llamada a la función para agregar el nuevo evento
      newEvent(event);
    },
    [draggedEvent, setDraggedEvent, setCounters, newEvent]
  );

  const eventContent = ({ event }) => (
    <div className="calendar-card-content">
      <img src={event.img} alt={event.title} />
      <div>{event.title}</div>
      <button
        onClick={() => releaseEvent(event.id)}
        style={{
          backgroundColor: 'red',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer',
        }}
      >
        Liberar
      </button>
    </div>
  );

  const confirmAssignament = () => {
    Swal.fire({
      title: "¿Confirmar asignaciones?",
      text: "Puede hacer cambios más adelante",
      icon: "success",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Confirmar",
      cancelButtonText: "Cancelar"
    }).then(async (result) => {
      if (result.isConfirmed) {

        if (events.length === 0) {
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Debe asignar al menos un docente",
          });

          return
        }

        // Cerrar el modal
        closeModal();

        // Formatear las fechas de los eventos a 'YYYY-MM-DD HH:mm:ss'
        const formattedEvents = events.map(event => ({
          ...event,
          start: format(new Date(event.start), 'yyyy-MM-dd HH:mm:ss'),
          end: format(new Date(event.end), 'yyyy-MM-dd HH:mm:ss')
        }));

        console.log(formattedEvents)

        try {
          // Realizar el POST a la API para insertar los eventos en la base de datos
          const response = await axios.post(ROUTES.CONFIRM_ASSIGNS, formattedEvents);

          // Si la respuesta es exitosa, muestra un mensaje de éxito
          if (response.status === 200) {
            Swal.fire({
              position: "top-end",
              icon: "success",
              title: "Horarios asignados",
              showConfirmButton: false,
              timer: 1500
            });
          }
        } catch (error) {
          console.log(error);
          Swal.fire({
            icon: "error",
            title: "Oops...",
            text: "Hubo un problema al asignar los horarios",
          });
        }
      }
    });
  };

  //#endregion

  return (
    <div className="assignament-calendar-container">

      <div className="slider-container">

        <Slider {...sliderSettings}>

          {teachers.map(({ matricula, nombre, ap1, ap2, foto }) => (
            <div
              key={matricula}
              draggable="true"
              data-nombre={nombre}
              data-ap1={ap1}
              data-ap2={ap2}
              data-matricula={matricula}
              data-img={foto}
              onDragStart={(e) => handleDragStart(e)}
              className="card"
            >
              <div className="card-top">
                <img src={foto} alt={`${nombre} ${ap1}`} />
              </div>

              <div className="card-bottom">
                <div className="card-title">
                  <h1>{`${nombre} ${ap1} ${ap2}`}</h1>
                </div>
                <p>{`Matrícula: ${matricula}`}</p>
              </div>
            </div>
          ))}

        </Slider>

      </div>

      <div className="calendar-container">
        <DragAndDropCalendar
          {...calendarProps}
          formats={{
            dayFormat: (date) => dayjs(date).format("dddd"),
          }}
          dayPropGetter={(date) => ({
            className: dayCellClass(date),
          })}
          events={events}
          components={{ event: eventContent }}
          dragFromOutsideItem={dragFromOutsideItem}
          onDropFromOutside={onDropFromOutside}
          onEventDrop={moveEvent}
          onEventResize={resizeEvent}
          onSelectSlot={newEvent}
        />
      </div>

      <button className='confirm-button' onClick={() => confirmAssignament()}>Confirmar Asignación</button>
    </div>

  )
}

export default AssignamentsCalendar