import React, { useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { CgWebsite } from "react-icons/cg";
import { BsGithub } from "react-icons/bs";
import { FaPlay } from "react-icons/fa";

function ProjectCards(props) {
  const [showPreview, setShowPreview] = useState(false);
  const previewTitleId = `project-preview-title-${props.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <>
      <Card className="project-card-view">
        <button
          type="button"
          className="project-preview-trigger"
          onClick={() => setShowPreview(true)}
          aria-label={`Ampliar captura de ${props.title}`}
        >
          <Card.Img variant="top" src={props.imgPath} alt={`Captura de ${props.title}`} />
          <span>Ver captura ampliada</span>
        </button>
        <Card.Body>
          <Card.Title>{props.title}</Card.Title>
          <Card.Text>{props.description}</Card.Text>
          {props.stack && (
            <p className="project-detail">
              <strong>Stack:</strong> {props.stack}
            </p>
          )}
          {props.challenges && (
            <p className="project-detail">
              <strong>Desafíos:</strong> {props.challenges}
            </p>
          )}
          <div className="project-actions">
            {props.ghLink && (
              <Button
                variant="primary"
                href={props.ghLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <BsGithub /> &nbsp; {props.repoLabel || "GitHub"}
              </Button>
            )}
            {props.repoNote && (
              <span className="project-repo-note">{props.repoNote}</span>
            )}
            {!props.isBlog && props.demoLink && (
              <Button
                variant="primary"
                href={props.demoLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <CgWebsite /> &nbsp; Demo en vivo
              </Button>
            )}
            {props.videoLink && (
              <Button
                variant="primary"
                href={props.videoLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaPlay /> &nbsp; Video demo
              </Button>
            )}
          </div>
        </Card.Body>
      </Card>
      <Modal
        show={showPreview}
        onHide={() => setShowPreview(false)}
        size="xl"
        centered
        aria-labelledby={previewTitleId}
      >
        <Modal.Header closeButton>
          <Modal.Title id={previewTitleId}>{props.title}</Modal.Title>
        </Modal.Header>
        <Modal.Body className="project-preview-modal-body">
          <img src={props.imgPath} alt={`Captura ampliada de ${props.title}`} />
        </Modal.Body>
      </Modal>
    </>
  );
}
export default ProjectCards;
