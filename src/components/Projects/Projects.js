import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import ProjectCard from "./ProjectCards";
import gastroFlowPreview from "../../Assets/preview-gastroflow.jpg";
import petCarePreview from "../../Assets/preview-petcare.png";

function Projects() {
  return (
    <Container fluid className="project-section">
      <Container>
        <h1 className="project-heading">
          Mis <strong className="purple">proyectos</strong>
        </h1>
        <p style={{ color: "var(--text-muted)" }}>
          Una selección de proyectos enfocados en construir experiencias web
          útiles, rápidas y responsive.
        </p>
        <p className="projects-more-link">
          En{" "}
          <a
            href="https://www.linkedin.com/in/julieta-purves/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>{" "}
          comparto más capturas, recorridos y novedades de mis proyectos.
        </p>
        <Row style={{ justifyContent: "center", paddingBottom: "10px" }}>
          <Col md={6} className="project-card">
            <ProjectCard
              imgPath={gastroFlowPreview}
              isBlog={false}
              title="GastroFlow - Sistema de Gestión para Restaurantes"
              description="Plataforma web para digitalizar la gestión interna de restaurantes y ofrecer una experiencia responsive para reservas y pedidos."
              stack="Next.js, TypeScript, Tailwind CSS, Context API y Stripe API"
              ghLink="https://github.com/JulietaPurves11"
              repoLabel="GitHub"
              videoLink="https://drive.google.com/file/d/11ZtORBChoYTDnb6EA-mXqNyleit-sCil/view?usp=sharing"
            />
          </Col>
          <Col md={6} className="project-card">
            <ProjectCard
              imgPath={petCarePreview}
              isBlog={false}
              title="PetCare - Gestión veterinaria"
              description="Aplicación mobile-first para gestionar turnos online, vacunas e historial clínico, con experiencias y permisos diferenciados para CLIENT, VET y ADMIN."
              stack="React, Vite, TypeScript, Node.js, Express, Prisma, PostgreSQL/Neon y Brevo API"
              challenges="Normalización de fechas en UTC-3 y envío de emails mediante API HTTPS."
              demoLink="https://petcare-frontend-sigma.vercel.app/"
              videoLink="https://drive.google.com/file/d/172pQb71-1Tl3mu-zfHuBI_xplonQQNFD/view?usp=sharing"
              repoNote="Repositorios privados (IP)"
            />
          </Col>
        </Row>
      </Container>
    </Container>
  );
}

export default Projects;
