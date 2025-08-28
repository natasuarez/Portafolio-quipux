import styled from "styled-components";
import Section from "./Section";

const Contenedor = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: flex-start;
  margin-top: 2rem;
  gap: 2rem;
  flex-wrap: wrap;
`;

const Card = styled.div`
  background: #f9f5ff; /* Morado muy claro */
  border: 1px solid #d1b3f3;
  border-radius: 16px;
  padding: 1.5rem;
  height: auto;
  width: 28%;
  min-width: 250px;
  box-shadow: 0 4px 10px rgba(106, 13, 173, 0.1);
  transition: all 0.3s ease;
  text-align: center;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 8px 20px rgba(106, 13, 173, 0.25);
    background: #f0e6ff;
  }

  h3 {
    margin-bottom: 1rem;
    color: #4b0082;
    font-size: 1.2rem;
  }

  ul {
    list-style: none;
    padding: 0;
  }

  li {
    margin-bottom: 0.6rem;
    font-size: 0.95rem;
    color: #333;
    position: relative;
    padding-left: 1.2rem;
    text-align: left;

    &::before {
      content: "✔";
      color: #6a0dad;
      font-size: 0.8rem;
      position: absolute;
      left: 0;
    }
  }
`;

const Tarjetas = () => {
  return (
    <Section border>
      <h2 style={{ textAlign: "center", color: "#4b0082" }}>Sobre mí</h2>
      <Contenedor>
        <Card>
          <h3>Hobbies</h3>
          <ul>
            <li>Tiktok</li>
            <li>Leer</li>
            <li>Series</li>
            <li>Películas</li>
            <li>Música</li>
          </ul>
        </Card>
        <Card>
          <h3>Gustos</h3>
          <ul>
            <li>Cocina</li>
            <li>Inteligencia Artificial</li>
            <li>Diseño Gráfico</li>
            <li>Programar</li>
          </ul>
        </Card>
        <Card>
          <h3>Reconocimientos</h3>
          <ul>
            <li>Estudiante destacado</li>
            <li>Premio a la excelencia académica</li>
            <li>Participación en hackatones</li>
          </ul>
        </Card>
      </Contenedor>
    </Section>
  );
};

export default Tarjetas;
