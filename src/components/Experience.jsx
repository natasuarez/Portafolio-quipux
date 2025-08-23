import styled from "styled-components";
import Container from "./Container";
import Section from "./Section";

const Item = styled.div`
  margin-bottom: 2rem;
`;

const Row = styled.div`
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
`;

const Badge = styled.span`
  background: #007bff;
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.9rem;
`;


const Experience = () => {
  return (
    <>
      <Section>
        <Container>

          <h2 style={{textAlign : "center"}}>EXPERIENCIA </h2>

          <Row>
            <h3>Astronauta de la Nasa</h3>
          </Row>

          {/* <Badge></Badge> */}

        </Container>
      </Section>
    </>
  );
};

export default Experience;
