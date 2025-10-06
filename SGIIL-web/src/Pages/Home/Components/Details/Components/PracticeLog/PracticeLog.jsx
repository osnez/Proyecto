import React from "react";
import "./style.css";

const PracticeLog = ({ isOpen, onClose, onSubmit, formData, setFormData }) => {
  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit();
  };

  return (
    <div className="modal-log-overlay">
      <div className="modal-content">
        <h2>Registrar Práctica</h2>
        <form onSubmit={handleSubmit}>
          <label>
            Grupo:
            <input
              type="text"
              name="grupo"
              placeholder="Ej. 1231V"
              value={formData.grupo.toUpperCase() || ""}
              onChange={handleChange}
            />
          </label>

          <label>
            Materia:
            <input
              type="text"
              placeholder="Ej. Quimica Orgánica"
              name="materia"
              value={formData.materia || ""}
              onChange={handleChange}
            />
          </label>

          <label>
            # Práctica:
            <input
              type="number"
              placeholder="Ej. 2"
              name="practice_number"
              value={formData.practice_number || ""}
              onChange={handleChange}
            />
          </label>

          <label>
            Nombre de Práctica:
            <input
              type="text"
              name="nombrePractica"
              placeholder="Ej. Polimeros"
              value={formData.nombrePractica || ""}
              onChange={handleChange}
            />
          </label>

          <label>
            # Alumnos:
            <input
              type="number"
              name="numAlumnos"
              placeholder="Ej. 23"
              value={formData.numAlumnos || ""}
              onChange={handleChange}
            />
          </label>

          <div className="modal-buttons">
            <button type="submit" className="custom-button">
              <div className="svg-wrapper-1">
                <div className="svg-wrapper">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                    <path fill="none" d="M0 0h24v24H0z"></path>
                    <path
                      fill="currentColor"
                      d="M1.946 9.315c-.522-.174-.527-.455.01-.634l19.087-6.362c.529-.176.832.12.684.638l-5.454 19.086c-.15.529-.455.547-.679.045L12 14l6-8-8 6-8.054-2.685z"
                    ></path>
                  </svg>
                </div>
              </div>
              <span>Registrar</span>
            </button>

            <button type="button" onClick={onClose} className="cancel-button">
              <div className="svg-wrapper-1">
                <div className="svg-wrapper">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24">
                    <path fill="none" d="M0 0h24v24H0z"></path>
                    <path
                      fill="currentColor"
                      d="M18.364 5.636c-.391-.391-1.022-.391-1.414 0L12 9.586 7.05 4.636c-.391-.391-1.022-.391-1.414 0s-.391 1.022 0 1.414L10.586 11l-5.95 5.95c-.391.391-.391 1.022 0 1.414s1.022.391 1.414 0L12 12.414l5.95 5.95c.391.391 1.022.391 1.414 0s.391-1.022 0-1.414L13.414 11l5.95-5.95c.391-.391.391-1.022 0-1.414z"
                    ></path>
                  </svg>
                </div>
              </div>
              <span>Cancelar</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default PracticeLog;