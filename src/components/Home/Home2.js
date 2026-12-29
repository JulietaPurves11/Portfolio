import React from "react";
import { Container, Row, Col } from "react-bootstrap";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <Row style={{ justifyContent: "center" }}>
          <Col md={10} className="home-about-description">
            <h1 style={{ fontSize: "2.6em" }}>
              UN POCO <span className="purple">SOBRE MÍ</span>
            </h1>
            <p className="home-about-body">
              Soy estudiante de la Licenciatura en Informática en la
              Universidad Nacional del Oeste y egresada del bootcamp Full Stack
              Web Developer de Henry.
              <br />
              <br />
              Desarrollo experiencias full stack con JavaScript y TypeScript,
              desde interfaces mobile-first hasta APIs y bases de datos.
              <br />
              <br />
              También me interesa la calidad del software: pruebo flujos,
              reviso la experiencia en distintos dispositivos y documento
              defectos para que cada entrega sea clara, consistente y confiable.
            </p>
            <div className="developer-terminal" aria-label="Información de Julieta">
              <div className="developer-terminal-header">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <pre>
                <code>
{`const julieta = {
  role: "Full Stack Developer",
  focus: "Mobile-first + QA Testing",
  stack: "React / Node.js / TypeScript",
  location: "Buenos Aires, Argentina",
  coffeeLevel: "100%"
};`}
                </code>
              </pre>
            </div>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
