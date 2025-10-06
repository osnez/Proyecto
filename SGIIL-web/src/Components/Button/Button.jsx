import React from "react";
import Loader from "../Loader/Loader"
import './style.css'

function Button(props) {
  return (
    <button className="button type1" type={props.type} onClick={props.onClick} disabled={props.loading}>
      {props.loading ?
        <Loader />
        :
        <span className="form-button-txt">{props.text}</span>
      }
    </button>
  );
}

export default Button;
