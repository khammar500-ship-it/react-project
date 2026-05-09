import Nav_home from "../components/Nav/Nav_home";
import SectionHeader from '../components/SectionHeader/SectionHeader';
import SectionOneHome from '../components/SectionOne/SectionOneHome/SectionOneHome';
import SectionTwoHome from "../components/SectionTwo/SectionTwoHome/SectionTwoHome";
import SectionThreeHome from "../components/SectionThree/SectionThreeHome/SectionThreeHome";
import SectionFourHome from "../components/SectionFour/SectionFourHome/SectionFourHome";
import SectionFiveHome from "../components/SectionFive/SectionFiveHome/SectionFiveHome";
import SectionSixHome from "../components/SectionSix/SectionSixHome/SectionSixHome";
import FooterHome from "../components/Footer/FooterHome/FooterHome";
import SectionSeven from "../components/SectionSeven/SectionSeven";
function Home() {
  return (
    <>
      <Nav_home />
      <SectionHeader/>
      <SectionOneHome/>
      <SectionTwoHome/>
      <SectionThreeHome/>
      <SectionFourHome/>
      <SectionFiveHome/>
      <SectionSixHome/>
      <SectionSeven/>
      <FooterHome/>
    </>
  )
}

export default Home