import React from "react";
import { Col, Row } from "react-bootstrap";
import { FaDatabase, FaFigma, FaGithub } from "react-icons/fa";
import { SiRender, SiVercel } from "react-icons/si";
import Git from "../../Assets/TechIcons/Git.svg";
import Postman from "../../Assets/TechIcons/Postman.svg";

function Toolstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs="auto" className="tech-icons">
        <img src={Git} alt="Git" className="tech-icon-images" />
        <div className="tech-icons-text">Git</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <FaGithub fontSize="24px" />
        <div className="tech-icons-text">GitHub</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <img src={Postman} alt="Postman" className="tech-icon-images" />
        <div className="tech-icons-text">Postman</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <FaFigma fontSize="24px" />
        <div className="tech-icons-text">Figma</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <SiVercel fontSize="24px" />
        <div className="tech-icons-text">Vercel</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <SiRender fontSize="24px" />
        <div className="tech-icons-text">Render</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <FaDatabase fontSize="24px" />
        <div className="tech-icons-text">Neon</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <div className="tech-icons-text tech-icons-text-only">Jira</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <div className="tech-icons-text tech-icons-text-only">Zephyr</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <div className="tech-icons-text tech-icons-text-only">DevTools</div>
      </Col>
    </Row>
  );
}

export default Toolstack;
