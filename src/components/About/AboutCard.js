import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p className="about-intro">
            Soy Julieta Purves, desarrolladora Full Stack y estudiante de la
            Licenciatura en Informática en la UNO. Me gusta construir
            aplicaciones web mobile-first que resuelvan problemas reales,
            cuidando tanto la interfaz como la lógica del backend y la calidad
            del producto.
          </p>
          <p className="about-intro">
            Trabajo con enfoque práctico, pruebas funcionales y documentación
            clara para detectar errores antes de llegar a producción.
          </p>
          <ul className="about-activity-list">
            <li className="about-activity">
              <ImPointRight /> Interfaces responsive y mobile-first
            </li>
            <li className="about-activity">
              <ImPointRight /> Desarrollo full stack y APIs mantenibles
            </li>
            <li className="about-activity">
              <ImPointRight /> Testing, validación y calidad de software
            </li>
          </ul>
          <p className="about-intro">
            Fuera del código, me recarga matear al sol, cocinar algo rico, leer,
            viciar un rato y conocer lugares nuevos.
          </p>
          <p className="about-quote">
            “Construyo con criterio, pruebo con detalle y mejoro en cada
            iteración.”
          </p>
          <footer className="blockquote-footer">— Julieta Purves</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
