import NavAbout from "../components/Nav/NavAbout/NavAbout"
import SectionHeaderContact from "../components/SectionHeader/SectionHeaderContact/SectionHeaderContact"
import SectionOneContact from "../components/SectionOne/SectionOneContact/SectionOneContact"
import SectionTwoContcat from "../components/SectionTwo/SectionTwoContcat/SectionTwoContcat"
import SectionThreeAbout from "../components/SectionThree/SectionThreeAbout/SectionThreeAbout"
import SectionSeven from "../components/SectionSeven/SectionSeven"
import FooterHome from "../components/Footer/FooterHome/FooterHome"
function Contact() {
  return (
    <>
      <NavAbout />
      <SectionHeaderContact/>
      <SectionOneContact/>
      <SectionTwoContcat/>
      <SectionThreeAbout/>
      <SectionSeven/>
      <FooterHome/>
    </>
  )
}

export default Contact