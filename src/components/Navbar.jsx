import styled from "styled-components";
import Container from "./Container";

const Nav = styled.nav`
  position: fixed;
  top: 0;
  width: 100%;
  background: linear-gradient(90deg, #6a0dad, #9b4dca); /* Morado degradado */
  color: white;
  padding: 1rem 0;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  z-index: 1000;
`;

const NavContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
`;

const BrandWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
`;

const ProfilePic = styled.img`
  width: 100px; /* Tamaño grande */
  height: 100px;
  border-radius: 50%;
  object-fit: cover; /* Mantiene proporciones */
  border: 4px solid #f3e8ff;
  box-shadow: 0 0 15px rgba(255, 255, 255, 0.7);
  transition: transform 0.4s ease, box-shadow 0.4s ease;

  &:hover {
    transform: scale(1.15) rotate(3deg);
    box-shadow: 0 0 25px #e0b3ff, 0 0 50px rgba(154, 82, 255, 0.6);
  }
`;

const Brand = styled.h2`
  margin: 0;
  font-size: 1.8rem;
  font-weight: bold;
  color: #f3e8ff;
  cursor: pointer;
  letter-spacing: 1px;
  text-shadow: 0 0 8px rgba(243, 232, 255, 0.8);
  transition: color 0.3s ease;

  &:hover {
    color: white;
    text-shadow: 0 0 12px #ffffff;
  }
`;

const NavLinks = styled.ul`
  list-style: none;
  display: flex;
  gap: 2.5rem;
  margin: 0;
  padding: 0;
`;

const NavItem = styled.li`
  a {
    color: #f3e8ff;
    text-decoration: none;
    font-weight: 500;
    position: relative;
    transition: color 0.3s ease, transform 0.2s ease;

    &:hover {
      color: white;
      transform: scale(1.1);
    }

    &::after {
      content: "";
      position: absolute;
      width: 0%;
      height: 2px;
      background: white;
      left: 0;
      bottom: -4px;
      transition: width 0.3s ease;
    }

    &:hover::after {
      width: 100%;
    }
  }
`;

const Navbar = () => {
  return (
    <Nav>
      <Container>
        <NavContainer>
          <BrandWrapper>
            <ProfilePic src="/nata.jpg" alt="Mi Foto" /> {/* Tu foto */}
            <Brand>Natalia</Brand>
          </BrandWrapper>
          <NavLinks>
            <NavItem><a href="#">Inicio</a></NavItem>
            <NavItem><a href="#">Proyectos</a></NavItem>
            <NavItem><a href="#">Contacto</a></NavItem>
          </NavLinks>
        </NavContainer>
      </Container>
    </Nav>
  );
};

export default Navbar;
