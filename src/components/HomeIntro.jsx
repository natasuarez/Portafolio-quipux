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
  background: linear-gradient(135deg, #6a0dad, #9b4dca);
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: bold;
`;

const HomeIntro = () => {
  return (
    <Section border={true}>
      <Container>
        <h2 style={{ textAlign: "center", color: "#4b0082" }}>INTRODUCCION</h2>

        <Item>
          <Row>
            
            
          </Row>
          <p>
            ¡Hola! Soy Natalia Peña, estudiante de Ingeniería de Sistemas con un gran interés en el desarrollo de software, la inteligencia artificial y la innovación tecnológica.  
Siempre he creído que la tecnología no solo transforma procesos, sino también vidas, y mi objetivo es ser parte de esa transformación aportando ideas y soluciones creativas.  

Me considero una persona curiosa, dedicada y con visión de futuro.  
Me encanta aprender cosas nuevas, enfrentar retos y trabajar en equipo para lograr grandes resultados.  
Dentro de este portafolio encontrarás una muestra de mis experiencias, mis aprendizajes, mis proyectos y un poco de mi historia personal.  

Quiero convertirme en una profesional capaz de impactar en el mundo digital, no solo con código, sino también con empatía, compromiso y pasión por lo que hago.  
Este espacio es una forma de mostrar mi camino hacia ese objetivo.


          </p>
          
        </Item>

        
      </Container>
    </Section>
  );
};

export default HomeIntro;
