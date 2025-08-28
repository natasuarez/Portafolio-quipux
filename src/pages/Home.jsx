import Education from "../components/Education";
import Tarjetas from "../components/Tarjetas";
import Experience from "../components/Experience";
import HomeIntro from "../components/HomeIntro";
import Skills from "../components/Skills";
import ContactInfo from "../components/ContactInfo";




export default function Home () {
  return (
    <>
      <HomeIntro />
      <Education />
      <Experience />
      <Skills />
      <ContactInfo />
      <Tarjetas />

    </>
  );
}