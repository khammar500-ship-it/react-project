import FooterHome from "../components/Footer/FooterHome/FooterHome"
import NavAbout from "../components/Nav/NavAbout/NavAbout"
import SectionHeaderAbout from "../components/SectionHeader/SectionHeaderAbout/SectionHeaderAbout"
import SectionOneAbout from "../components/SectionOne/SectionOneAbout/SectionOneAbout"
import SectionSeven from "../components/SectionSeven/SectionSeven"
import SectionThreeAbout from "../components/SectionThree/SectionThreeAbout/SectionThreeAbout"
import SectionTwoAbout from "../components/SectionTwo/SectionTwoAbout/SectionTwoAbout"


function About() {
  return(
    <>
      <NavAbout/>
      <SectionHeaderAbout/>
      <SectionOneAbout/>
      <SectionTwoAbout/>
      <SectionThreeAbout/>
      <SectionSeven/>
      <FooterHome/>
    </>
    )
}

export default About