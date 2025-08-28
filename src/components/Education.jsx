import styled from "styled-components";
import Container from "./Container";
import Section from "./Section";

const Item = styled.div`
  margin-bottom: 2rem;
  padding: 1rem;
  border-left: 4px solid #6a0dad; /* Morado oscuro */
  background: #f9f5ff; /* Fondo morado muy claro */
  border-radius: 12px;
  box-shadow: 0px 3px 8px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease-in-out;

  &:hover {
    transform: translateY(-4px);
  }
`;

const Badge = styled.span`
  background: #e5d4f9; /* Morado pastel */
  color: #4b0082; /* Morado oscuro para el texto */
  padding: 0.4rem 0.9rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: bold;
  border: 1px solid #9b4dca; /* Borde sutil */
  transition: all 0.3s ease;

  &:hover {
    background: #d1b3f3;
    color: #3a006b;
  }
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;

  h3 {
    margin: 0;
    color: #4b0082; /* Índigo/morado */
  }

  span {
    font-size: 0.9rem;
    font-style: italic;
    color: #6a0dad;
  }
`;

const Education = () => {
  return (
    <Section border={true}>
      <Container>
        <h2 style={{ textAlign: "center", color: "#4b0082" }}>EDUCACIÓN</h2>

        <Item>
          <Row>
            <div>
              <h3>Ingeniería de Sistemas</h3>
              <Badge>Universidad Nacional de Colombia</Badge>
            </div>
            <span>ene. 2026 - dic. 2030</span>
          </Row>
          <p>
            Formación integral en desarrollo de software, bases de datos,
            inteligencia artificial y gestión de proyectos tecnológicos.
          </p>
          <ul>
            <li>Reconocimiento como mejor promedio académico 2028.</li>
            <li>Participación en semillero de investigación en Ciberseguridad.</li>
          </ul>
        </Item>

        <Item>
          <Row>
            <div>
              <h3>Especialización en Inteligencia Artificial</h3>
              <Badge>Universidad de los Andes - Bogotá</Badge>
            </div>
            <span>feb. 2031 - dic. 2032</span>
          </Row>
          <p>
            Estudios enfocados en aprendizaje automático, visión por computadora
            y procesamiento del lenguaje natural.
          </p>
          <ul>
            <li>Proyecto destacado: modelo IA para análisis de datos médicos.</li>
            <li>Beca por excelencia académica durante toda la especialización.</li>
          </ul>
        </Item>

        <Item>
          <Row>
            <div>
              <h3>Maestría en Ciencia de Datos</h3>
              <Badge>Universidad Javeriana - Bogotá</Badge>
            </div>
            <span>ago. 2033 - dic. 2035</span>
          </Row>
          <p>
            Profundización en big data, analítica predictiva y soluciones de
            inteligencia empresarial.
          </p>
          <ul>
            <li>Trabajo de grado: plataforma de predicción de movilidad urbana.</li>
            <li>Conferencista invitada en congreso de Data Science LATAM 2035.</li>
          </ul>
        </Item>
      </Container>
    </Section>
  );
};

export default Education;
