import React from "react";
import { Col, Row } from "react-bootstrap";
import {
  SiCss3,
  SiExpress,
  SiHtml5,
  SiNestjs,
  SiNextdotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTypescript,
} from "react-icons/si";
import Javascript from "../../Assets/TechIcons/Javascript.svg";
import Node from "../../Assets/TechIcons/Node.svg";
import Tailwind from "../../Assets/TechIcons/Tailwind.svg";

function Techstack() {
  return (
    <Row style={{ justifyContent: "center", paddingBottom: "50px" }}>
      <Col xs="auto" className="tech-icons">
        <SiReact fontSize="24px" />
        <div className="tech-icons-text">React.js</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <SiNextdotjs fontSize="24px" />
        <div className="tech-icons-text">Next.js</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <SiTypescript fontSize="24px" />
        <div className="tech-icons-text">TypeScript</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <img src={Javascript} alt="JavaScript" />
        <div className="tech-icons-text">JavaScript (ES6+)</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <img src={Tailwind} alt="Tailwind CSS" />
        <div className="tech-icons-text">Tailwind CSS</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <SiHtml5 fontSize="24px" />
        <div className="tech-icons-text">HTML5</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <SiCss3 fontSize="24px" />
        <div className="tech-icons-text">CSS3</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <img src={Node} alt="Node.js" />
        <div className="tech-icons-text">Node.js</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <SiExpress fontSize="24px" />
        <div className="tech-icons-text">Express.js</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <SiNestjs fontSize="24px" />
        <div className="tech-icons-text">NestJS</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <SiPrisma fontSize="24px" />
        <div className="tech-icons-text">Prisma</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <SiPostgresql fontSize="24px" />
        <div className="tech-icons-text">PostgreSQL / SQL</div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <div className="tech-icons-text tech-icons-text-only">
          QA / Testing funcional
        </div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <div className="tech-icons-text tech-icons-text-only">
          APIs REST y SOAP
        </div>
      </Col>
      <Col xs="auto" className="tech-icons">
        <div className="tech-icons-text tech-icons-text-only">
          Testing responsive
        </div>
      </Col>
    </Row>
  );
}

export default Techstack;
