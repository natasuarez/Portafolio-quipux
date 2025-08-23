import styled from "styled-components";
import Section from "./Section";

const Contenedor = styled.div`
    display: flex;
    justify-content: space-around;
    align-items: center;
    margin-top: 2rem;
`
const Card = styled.div`
    background: #f8f9fa;
    border: 1px solid #ddd;
    border-radius: 8px;
    padding: 1rem;
    height: 200px;

    width: 30%;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    overflow: hidden;
    ul {
        list-style-type: none;
        padding: 0;
    }
    li {
        margin-bottom: 0.5rem;
    }
`



const  Tarjetas = () => {
  return (
    <>
      <Section border>
        <Contenedor>
          <h2 style={{ textAlign: "center" }}>Hobbies</h2>
          <h2 style={{ textAlign: "center" }}>Gustos</h2>
          <h2 style={{ textAlign: "center" }}>Reconocimiento</h2>
        </Contenedor>
        <Contenedor>
          <Card>
            <ul>
              <li> - Videojuegos</li>
              <li> - Anime</li>
              <li> - Series</li>
              <li> - Películas</li>
              <li> - Música</li>
            </ul>
          </Card>
          <Card>
            <ul>
              <li> - Programación</li>
              <li> - Inteligencia Artificial</li>
              <li> - Desarrollo Web</li>
              <li> - Desarrollo de Videojuegos</li>
            </ul>
          </Card>
          <Card>
            <ul>
              <li> - Estudiante destacado</li>
              <li> - Premio a la excelencia académica</li>
              <li> - Participación en hackatones</li>
            </ul>
          </Card>

        </Contenedor>

      </Section>
    </>
  );
};

export default Tarjetas;
