import React from "react";
import "./style.css";

function Input(props) {
  return (
    <div className="input-group">
      <input
        type={props.type}
        autoComplete="off"
        name={props.name}
        className="input"
        required=""
        placeholder={props.placeholder}
        onChange={props.onChange}
        value={props.value}
      />
    </div>
  );
}

export default Input;
