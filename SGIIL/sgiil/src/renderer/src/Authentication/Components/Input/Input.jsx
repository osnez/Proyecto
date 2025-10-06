import React from "react";
import "./style.css";

function Input(props) {
  return (
    <div className="input-group">
      <input
        type={props.type}
        name={props.name}
        value={props.value}
        onChange={props.onChange}
        maxLength={props.maxLength}
        required
      />
      <label>{props.text}</label>
      <i></i>
    </div>
  );
}

export default Input;
