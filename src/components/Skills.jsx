import styled from "styled-components";
import Container from "./Container";
import Section from "./Section";

const Item = styled.div`
  margin-bottom: 2rem;
  padding: 1rem;
  border-left: 4px solid #6a0dad; /* Morado */
  background: #f9f5ff; /* Fondo claro morado */
  border-radius: 12px;
  box-shadow: 0px 3px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease-in-out;

  &:hover {
    transform: translateY(-4px);
  }
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;

  h3 {
    margin: 0;
    color: #4b0082;
  }

  span {
    font-size: 0.9rem;
    font-style: italic;
    color: #6a0dad;
  }
`;

const Badge = styled.span`
  background: linear-gradient(135deg, #ffffffff, #ffffffff);
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: bold;
`;

const Skills = () => {
  return (
    <Section border={true}>
      <Container>
        <h2 style={{ textAlign: "center", color: "#4b0082" }}>HABILIDADES</h2>

        <Item>
  <Row>
    <div>
      <h3>Habilidad Técnica</h3>
      <Badge>Programación</Badge>
    </div>
    <span>2023 - Actualidad</span>
  </Row>
  <p>
    Experiencia en lenguajes como Python, Java y JavaScript, aplicados a
    proyectos escolares y personales.
  </p>
</Item>

<Item>
  <Row>
    <div>
      <h3>Habilidad Personal</h3>
      <Badge>Trabajo en Equipo</Badge>
    </div>
    <span>2022 - Actualidad</span>
  </Row>
  <p>
    Capacidad para colaborar con compañeros en proyectos académicos,
    asegurando organización y cumplimiento de objetivos.
  </p>
</Item>

<Item>
  <Row>
    <div>
      <h3>Habilidad Creativa</h3>
      <Badge>Diseño Web</Badge>
    </div>
    <span>2024 - Actualidad</span>
  </Row>
  <p>
    Creación de páginas web con HTML, CSS y React, enfocadas en experiencias
    atractivas e intuitivas para el usuario.
  </p>
</Item>

<Item>
  <Row>
    <div>
      <h3>Habilidad Académica</h3>
      <Badge>Resolución de Problemas</Badge>
    </div>
    <span>2021 - Actualidad</span>
  </Row>
  <p>
    Capacidad para analizar situaciones complejas y encontrar soluciones
    prácticas, aplicando pensamiento lógico y matemático.
  </p>
</Item>

      </Container>
    </Section>
  );
};

export default Skills;
