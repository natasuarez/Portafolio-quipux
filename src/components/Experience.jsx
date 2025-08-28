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

const Experience = () => {
  return (
    <Section border={true}>
      <Container>
        <h2 style={{ textAlign: "center", color: "#4b0082" }}>EXPERIENCIA</h2>

        <Item>
          <Row>
            <div>
              <h3>Astronauta en Entrenamiento</h3>
              <Badge>NASA - Houston</Badge>
            </div>
            <span>2040 - Presente</span>
          </Row>
          <p>
            Entrenamiento avanzado en exploración espacial, robótica aplicada a
            misiones interplanetarias y liderazgo en proyectos internacionales.
          </p>
          <ul>
            <li>Simulaciones de misiones a Marte con tripulación internacional.</li>
            <li>Desarrollo de software para control de naves en tiempo real.</li>
          </ul>
        </Item>

        <Item>
          <Row>
            <div>
              <h3>Ingeniera de Software Senior</h3>
              <Badge>Google - California</Badge>
            </div>
            <span>2035 - 2040</span>
          </Row>
          <p>
            Lideré equipos de desarrollo en proyectos de inteligencia
            artificial, enfocados en mejorar la vida de millones de usuarios.
          </p>
          <ul>
            <li>Diseño de un sistema de IA para traducción universal en tiempo real.</li>
            <li>Ganadora del premio "Women in Tech 2038".</li>
          </ul>
        </Item>

        <Item>
          <Row>
            <div>
              <h3>Fundadora y CEO</h3>
              <Badge>Startup TechNova - Bogotá</Badge>
            </div>
            <span>2030 - 2035</span>
          </Row>
          <p>
            Creación de una empresa de software enfocada en soluciones para
            educación con realidad aumentada y aprendizaje inmersivo.
          </p>
          <ul>
            <li>Expansión a 12 países de Latinoamérica.</li>
            <li>Reconocida por Forbes como una de las "100 mujeres líderes del futuro".</li>
          </ul>
        </Item>
      </Container>
    </Section>
  );
};

export default Experience;
