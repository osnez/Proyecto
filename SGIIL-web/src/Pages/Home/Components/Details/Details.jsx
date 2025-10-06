import React, { useEffect, useState, Suspense } from "react";
import { useOutletContext } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { format } from 'date-fns';
import { FaFileUpload } from "react-icons/fa";
import { RiCalendarScheduleFill } from "react-icons/ri";
import ROUTES from "../../../../Routes";
import Register from './Components/PracticeLog/PracticeLog';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

import './style.css';

function Details() {
  const user = useOutletContext();

  const [loanHistory, setLoanHistory] = useState([]);
  const [currentLoans, setCurrentLoans] = useState([]);
  const [sanctions, setSanctions] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [labId, setLabId] = useState('');

  const fetchLoanHistory = async (enrollment) => {
    const response = await axios.post(ROUTES.GET_LOAN_HYSTORY, { enrollment });
    setLoanHistory(response.data.result);
  };

  const fetchSanctions = async (enrollment) => {
    const response = await axios.post(ROUTES.GET_SANCTIONS, { enrollment });
    setSanctions(response.data.result);
  };

  const fetchCurrentLoans = async (enrollment) => {
    const response = await axios.post(ROUTES.GET_CURRENT_LOAN, { enrollment });
    setCurrentLoans(response.data.result);
  };

  const fetchSchedule = async (enrollment) => {
    const response = await axios.post(ROUTES.GET_SCHEDULE, { enrollment });
    setSchedule(response.data.result);
  };

  useEffect(() => {
    fetchLoanHistory(user.matricula);
    fetchSanctions(user.matricula);
    fetchCurrentLoans(user.matricula);
    setLoading(false);

    if (user.rol === 'docente') fetchSchedule(user.matricula);
  }, []);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [selectedLoanDetails, setSelectedLoanDetails] = useState(null);
  const [formData, setFormData] = useState({ grupo: '', materia: '', nombrePractica: '', numAlumnos: '', practice_number: '' });
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);


  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const handleLoanClick = async (loanId) => {
    try {
      const response = await axios.post(ROUTES.GET_LOAN_DETAIL, { loanId });
      setSelectedLoanDetails(response.data.result);
    } catch (error) {
      console.error("Error al cargar los detalles del préstamo:", error);
    }
  };

  const closeLoanDetails = () => setSelectedLoanDetails(null);

  const handleFormSubmit = async () => {
    try {
      const registrationData = { enrollment: user.matricula, labId, ...formData };
      console.log("Datos enviados:", registrationData);
      const response = await axios.post(ROUTES.REGISTER_PRACTICE, registrationData);

      if (response.status === 200) {
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Práctica registrada",
          showConfirmButton: false,
          timer: 1500
        });
        setIsModalOpen(false);
      }
    } catch (error) {
      console.error("Error al registrar la práctica:", error);
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Error al registrar la práctica",
      });
    }
  };

  if (loading) {
    return <p>Cargando...</p>;
  }

  if (!user) {
    return <p>No se encontró información.</p>;
  }

  const SanctionsComponent = () => (
    sanctions.length > 0 ? (
      sanctions.map((sanction, index) => (
        <div key={index} className="loan-card sanction">
          <h2>{sanction.nombre}</h2>
          <p>{sanction.observacion}</p>
        </div>
      ))
    ) : (
      <p>No tienes sanciones</p>
    )
  );

  const LoansComponent = () => (
    currentLoans.length > 0 ? (
      currentLoans.map((loan, index) => (
        <div key={index} className="loan-card request">
          <h2>Prestamo ID: {loan.idPrestamo}</h2>
          <p>Status: {loan.estado}</p>
          <p>Fecha: {format(loan.fechaPrestamo, 'yyyy-MM-dd HH:mm:ss')}</p>
        </div>
      ))
    ) : (
      <p>No tienes préstamos pendientes</p>
    )
  );

  const LoanHistoryComponent = () => (
    loanHistory.length > 0 ? (
      loanHistory.map((loan, index) => (
        <div key={index} className="loan-card history" onClick={() => handleLoanClick(loan.idPrestamo)}>
          <h2>Prestamo ID: {loan.idPrestamo}</h2>
          <p>Status: {loan.estado}</p>
          <p>Fecha: {format(loan.fechaPrestamo, 'yyyy-MM-dd HH:mm:ss')}</p>
        </div>
      ))
    ) : (
      <p>No tienes historial de préstamos</p>
    )
  );

  const ScheduleComponent = () => {
    const days = ["domingo", "lunes", "martes", "miercoles", "jueves", "viernes", "sabado"];
    const todayIndex = new Date();
    const today = days[todayIndex.getDay()];

    const filteredSchedule = schedule.filter((assign) => {
      const assignDate = new Date(assign.start);
      const assignMatch = days[assignDate.getDay()];
      return today === assignMatch;
    });

    return filteredSchedule.length > 0 ? (
      filteredSchedule.map((assign, index) => (
        <div key={index} className="schedule-card">
          <div className="schedule-info">
            <h2>{assign.nombre}</h2>
            <p>Hora de entrada: {format(assign.start, "HH:mm")}</p>
            <p>Hora de salida: {format(assign.end, "HH:mm")}</p>
          </div>
          <div className="register-icon-container">
            <FaFileUpload
              className="register-icon"
              onClick={() => handleRegisterPractice(format(assign.start, "HH:mm"), format(assign.end, "HH:mm"), assign.idLaboratorio)}
              title="Registrar Práctica"
            />
          </div>
        </div>
      ))
    ) : (
      <p>No tienes horarios asignados para hoy</p>
    );
  };

  const isCurrentTimeInRange = (start, end) => {
    const hour = new Date().getHours();
    const minutes = new Date().getMinutes();
    const time = hour + ":" + minutes;

    return time >= start && time <= end;
  };

  const handleRegisterPractice = (start, end, labId) => {
    if (isCurrentTimeInRange(start, end)) {
      setIsModalOpen(true);
      setLabId(labId);
    } else {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "No puedes registrar prácticas fuera de horario!",
      });
    }
  };

  return (
    <div className='main-content-wrapper'>
      {user.grupo === '' && user.carrera === '' && user.rol === 'alumno' ? (
        <p className="error-group">POR FAVOR CONFIGURE SU GRUPO Y CARRERA ANTES DE CONTINUAR</p>
      ) : (
        <>
          <div className="detail-banner">
            <img src={user.foto} alt="foto de perfil" />
            <div className="detail-banner-info">
              <h1>Detalle de actividad</h1>
              <h2>Matricula: {user.matricula}</h2>
              <h3>{user.nombre} {user.ap1} {user.ap2}</h3>
            </div>
            {/* Horarios de Laboratorio */}
            {user.rol === "docente" && (
              <>
                <button
                  className="schedule-modal-button"
                  onClick={() => setIsScheduleModalOpen(true)} // Abrir el modal
                >
                  <span className="schedule-number">{schedule.length}</span>
                  <RiCalendarScheduleFill />
                </button>
                <div className="schedule-card-container">
                  <div className="schedule-cards-wrapper">
                    <Suspense fallback={<p>Cargando horarios...</p>}>
                      <ScheduleComponent />
                    </Suspense>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Slider container */}
          <div className="slider-detail-container">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              navigation={false}
              loop={true}
              pagination={{ clickable: true }}
              modules={[Pagination]}
            >
              <SwiperSlide>
                <h1 className="slider-title">Solicitudes Pendientes</h1>
                <Suspense fallback={<p>Cargando solicitudes pendientes...</p>}>
                  <div className="slide-card-wrapper">
                    <LoansComponent />
                  </div>
                </Suspense>
              </SwiperSlide>
              <SwiperSlide>
                <h1 className="slider-title">Historial de Sanciones</h1>
                <Suspense fallback={<p>Cargando sanciones...</p>}>
                  <div className="slide-card-wrapper">
                    <SanctionsComponent />
                  </div>
                </Suspense>
              </SwiperSlide>
              <SwiperSlide>
                <h1 className="slider-title">Historial de Préstamos</h1>
                <Suspense fallback={<p>Cargando historial de préstamos...</p>}>
                  <div className="slide-card-wrapper">
                    <LoanHistoryComponent />
                  </div>
                </Suspense>
              </SwiperSlide>
            </Swiper>
          </div>

          {/* Detalles del préstamo */}
          {selectedLoanDetails && (
            <div className="loan-details-form">
              <button onClick={closeLoanDetails} className="close-detail-button">
                X
              </button>
              <h2>Detalles del Préstamo</h2>
              {selectedLoanDetails.map((detail, index) => (
                <div key={index} className="loan-detail-item">
                  <img src="/img/logo.png" alt="foto de articulo" />
                  <p>Articulo: {detail.nombre}</p>
                  <p>Cantidad Solicitada: {detail.CantidadSolicitada}</p>
                </div>
              ))}
            </div>
          )}

          {/* Formulario de registro de práctica */}
          {isModalOpen && (
            <Register
              isOpen={isModalOpen}
              onClose={closeModal}
              onSubmit={handleFormSubmit}
              formData={formData}
              setFormData={setFormData}
            />
          )}

          {/* MODAL PARA HORARIOS EN MOBILE */}
          {isScheduleModalOpen && (
            <div className="schedule-modal">
              <div className="schedule-modal-content">
                <button onClick={() => setIsScheduleModalOpen(false)} className="close-modal-button">X</button>
                <h1>Horarios de Laboratorio</h1>
                <Suspense fallback={<p>Cargando horarios...</p>}>
                  <ScheduleComponent />
                </Suspense>
              </div>
            </div>
          )}

        </>
      )}
    </div>
  );
}

export default Details;