import React from "react";
import "../hojas-de-estilo/Testimonio.css";

function Testimonio(props) {
  return (
    <div className="contenedor-testimonio">
      <img
        className="imagen-testimonio"
        src={`/imagenes/testimonio-${props.imagen}.png`}
        alt={`Foto de ${props.nombre}`}
      />
      <div className="contenedor-texto-testimonio">
        <p className="nombre-testimonio">
          <strong>{props.nombre}</strong> en {props.pais}
        </p>
        <p className="cargo-testimonio">
          {props.cargo} en <strong>{props.empresa}</strong>
        </p>
        <p className="texto-testimonio">
          "
          {props.testimonio.map((fragmento, index) =>
            fragmento.negrita ? (
              <strong key={index}>{fragmento.contenido}</strong>
            ) : (
              <span key={index}>{fragmento.contenido}</span>
            ),
          )}
          "
        </p>
      </div>
    </div>
  );
}

export default Testimonio;
