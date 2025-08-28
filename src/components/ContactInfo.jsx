import styled from "styled-components";
import Container from "./Container";
import Section from "./Section";

const ContactWrapper = styled.div`
  display: flex;
  justify-content: space-around;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 2rem;
  margin-top: 2rem;
`;

const ContactCard = styled.div`
  background: #f9f5ff;
  border: 1px solid #e0c3fc;
  border-radius: 15px;
  padding: 2rem;
  text-align: center;
  flex: 1;
  min-width: 250px;
  max-width: 300px;
  box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-6px);
    box-shadow: 0px 6px 15px rgba(106, 13, 173, 0.3);
  }

  h3 {
    margin-bottom: 0.5rem;
    color: #4b0082;
  }

  p {
    color: #555;
    margin-bottom: 1rem;
  }

  a {
    display: inline-block;
    margin-top: 0.5rem;
    color: #6a0dad;
    font-weight: bold;
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: #4b0082;
      text-decoration: underline;
    }
  }

  i {
    font-size: 2rem;
    color: #6a0dad;
    margin-bottom: 0.5rem;
  }
`;

const ContactInfo = () => {
  return (
    <Section border>
      <Container>
        <h2 style={{ textAlign: "center", color: "#4b0082" }}>Contáctame</h2>
        <p style={{ textAlign: "center", maxWidth: "600px", margin: "0 auto", color: "#555" }}>
          Si quieres ponerte en contacto conmigo, aquí tienes mis redes y formas
          de comunicación. ¡Será un gusto hablar contigo!
        </p>

        <ContactWrapper>
          <ContactCard>
            <i className="icon ion-email" />
            <h3>Email</h3>
            <p>nataliasuarezxx@gmail.com</p>
            <a href="mailto:nataliasuarezxxgmail.com">Escríbeme</a>
          </ContactCard>

          <ContactCard>
            <i className="icon ion-social-whatsapp" style={{ color: "#25D366" }} />
           <h3>WhatsApp</h3>
          <p>+57 321 6817598</p>
           <a
             href="https://wa.me/573216817598"
             target="_blank"
             rel="noopener noreferrer"
            >
    Chatea conmigo
  </a>
</ContactCard>
          <ContactCard>
            <i className="icon ion-social-instagram" />
            <h3>Instagram</h3>
            <p>@nataliasuarez_xx</p>
            <a href="https://instagram.com/nataliasuarez_xx" target="_blank" rel="noopener noreferrer">
              Sígueme
            </a>
          </ContactCard>
        </ContactWrapper>
      </Container>
    </Section>
  );
};

export default ContactInfo;
