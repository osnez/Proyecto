import React from "react";
import { Link } from "react-router-dom";
import './style.css'

function UnderlineLink(props) {
  return <Link className="underline-link" to={props.to}>{props.text}</Link>;
}

export default UnderlineLink;
