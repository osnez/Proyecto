import React from 'react';
import './style.css';

import { FaDownload } from "react-icons/fa6";
import { PDFDownloadLink } from '@react-pdf/renderer';

function Card(props) {

  return (
    <PDFDownloadLink
      className='document-card'
      document={props.document}
      fileName={props.filename}
    >
      {({ loading, url, error, blob }) =>
        loading ? (
          <p>Generando documento, espere por favor...</p>
        ) : (
          <button disabled={loading}>
            <div className="document-card-icon">
              <FaDownload />
            </div>
            <img src={props.src} alt="" />
            <h1>{props.text}</h1>
          </button>
        )
      }
    </PDFDownloadLink>
  );
}

export default Card;
