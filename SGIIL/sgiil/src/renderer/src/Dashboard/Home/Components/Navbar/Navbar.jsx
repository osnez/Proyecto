import React from "react";
import "./style.css";
import { Link, NavLink } from "react-router-dom";
import Icon from "../../../Components/Icon/Icon";
import {
  faBoxesStacked,
  faDashboard,
  faFile,
  faFlask,
  faGear,
  faListCheck,
  faBook,
  faArrowRightFromBracket,
  faFileArchive,
  faQuestion
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";
import ROUTES from "../../../../Routes";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {
    try {

      Swal.fire({
        title: "¿Seguro de cerrar sesión?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#32a852",
        cancelButtonColor: "#d33",
        confirmButtonText: "Cerrar Sesión",
        cancelButtonText: "Cancelar",
      }).then((result) => {
        if (result.isConfirmed) {
          const response = axios.get(ROUTES.LOGOUT, { withCredentials: true });
          navigate('/');
        }
      });

    } catch (error) {
      Swal.fire({
        title: "Error al cerrar sesion",
        icon: "error"
      });
    }
  }

  return (
    <div className="navbar">
      <img className="navbar-profile" src="./img/rhino.png" alt="" />

      <NavLink
        className={({ isActive }) =>
          isActive ? "navbar-link active" : "navbar-link"
        }
        to="summary"
      >
        <Icon css="navbar-icon" icon={faDashboard} />
      </NavLink>

      <NavLink
        className={({ isActive }) =>
          isActive ? "navbar-link active" : "navbar-link"
        }
        to="inventory"
      >
        <Icon css="navbar-icon" icon={faBoxesStacked} />
      </NavLink>

      <NavLink
        className={({ isActive }) =>
          isActive ? "navbar-link active" : "navbar-link"
        }
        to="assignaments"
      >
        <Icon css="navbar-icon" icon={faFlask} />
      </NavLink>

      <NavLink
        className={({ isActive }) =>
          isActive ? "navbar-link active" : "navbar-link"
        }
        to="loans"
      >
        <Icon css="navbar-icon" icon={faListCheck} />
      </NavLink>

      <NavLink
        className={({ isActive }) =>
          isActive ? "navbar-link active" : "navbar-link"
        }
        to="documents"
      >
        <Icon css="navbar-icon" icon={faFileArchive} />
      </NavLink>

      <NavLink
        className={({ isActive }) =>
          isActive ? "navbar-link active" : "navbar-link"
        }
        to="help"
      >
        <Icon css="navbar-icon" icon={faQuestion} />
      </NavLink>

      <div className="navbar-options">
        <NavLink
          className={({ isActive }) =>
            isActive ? "navbar-link active" : "navbar-link"
          }
          to="config"
        >
          <Icon css="navbar-icon" icon={faGear} />
        </NavLink>

        <button className="logout-button" onClick={logout}>
          <Icon css="navbar-icon" icon={faArrowRightFromBracket} />
        </button>
      </div>
    </div>
  );
}

export default Navbar;
