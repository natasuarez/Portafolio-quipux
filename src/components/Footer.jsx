import styled from "styled-components";
import Container from "./Container";

const Foot = styled.footer`
  padding: 2rem 0;
  border-top: 2px solid #6a0dad; /* Morado */
  margin-top: 2rem;
  background: #f9f5ff; /* Fondo suave morado */
  text-align: center;
`;

const Links = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  margin-bottom: 1rem;

  a {
    text-decoration: none;
    color: #4b0082;
    font-weight: 500;
    transition: color 0.3s ease;

    &:hover {
      color: #9b4dca; /* Morado claro al pasar */
    }
  }
`;

const Social = styled.div`
  display: flex;
  justify-content: center;
  gap: 1.2rem;
  margin-bottom: 1rem;

  a {
    display: flex;
    align-items: center;
    justify-content: center;
    background: #e5d4f9;
    border-radius: 50%;
    width: 35px;
    height: 35px;
    transition: all 0.3s ease;

    i {
      font-size: 1.2rem;
      color: #4b0082;
    }

    &:hover {
      background: #9b4dca;
      transform: scale(1.1);

      i {
        color: white;
      }
    }
  }
`;

const Copy = styled.p`
  font-size: 0.85rem;
  color: #6a0dad;
  margin-top: 1rem;
`;

const Footer = () => {
  return (
    <Foot>
      <Container>
        <Links>
          <a href="#">Sobre mí</a>
          <a href="#">Contáctame</a>
          <a href="#">Proyectos</a>
        </Links>
        <Social>
          <a href="#"><i className="icon ion-social-facebook" /></a>
          <a href="#"><i className="icon ion-social-instagram-outline" /></a>
          <a href="#"><i className="icon ion-social-twitter" /></a>
        </Social>
        <Copy>© {new Date().getFullYear()} Natalia Peña - Todos los derechos reservados</Copy>
      </Container>
    </Foot>
  );
};

export default Footer;
