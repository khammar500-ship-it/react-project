import styles from "./SectionOneHome.module.css";
import Card from "../../Cards/Card";
import img1 from "../../../image/brandLogo1_1.svg"
import img2 from "../../../image/brandLogo1_2.svg"
import img3 from "../../../image/brandLogo1_3.svg"
import img4 from "../../../image/brandLogo1_4.svg"
import img5 from "../../../image/brandLogo1_5.svg"
import img6 from "../../../image/serviceIcon1_2.svg"
import img7 from "../../../image/serviceIcon1_3.svg"
import img8 from "../../../image/serviceIcon1_4.svg"
import img9 from "../../../image/serviceIcon1_1.svg"


import { SlArrowLeftCircle, SlArrowRightCircle } from "react-icons/sl";
import { VscArrowRight, VscArrowLeft } from "react-icons/vsc";

const cardsData = [
  {
    image: img6,
    title: "Woo Commerce",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora nostrum unde voluptatem error",
    button: " Read more "

  },
  {
    image: img7,
    title: "CRM Solitions",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora nostrum unde voluptatem error",
    button: " Read more "
  },
  {
    image: img8,
    title: "WWeb Deigen",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora nostrum unde voluptatem error",
    button: " Read more "
  },
  {
    image: img9,
    title: "Data Guard Sentinel",
    text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Tempora nostrum unde voluptatem error"
    , button: " Read more "
  }

];

function SectionOneHome() {
  return (
    <div className={styles.SectionOneHome}>
      <div className={styles.GropIconImg}>
        <img src={img1} alt="" />
        <img src={img2} alt="" />
        <img src={img3} alt="" />
        <img src={img4} alt="" />
        <img src={img5} alt="" />
      </div>
      <div className={styles.SectionOneHomeLine}></div>

      <div className={`continar ${styles.SectionOneHomeDiv}`}>
        <div className={styles.SectionOneHomeDivDiv}>
          <div className={styles.SectionOneHomeDivDivDiv}>
            <p className={styles.SectionOneHomeDivDivDivP}> <VscArrowLeft /> OUR SERVICES  <VscArrowRight /></p>
            <h1>Elevating Businesses With It Ingenuty</h1>
          </div>
          <div className={styles.SectionOneHomeParentOfbutton}>
            <button>←</button>
            <button>→</button>
          </div>
        </div>
        <div>
          <div className={styles.SectionOneHomeGropCard}>
            <div>
              {cardsData.slice(0,2).map((item, index) => (
              <Card
                key={index}
                image={item.image}
                title={item.title}
                text={item.text}
                button={item.button}
              />
            ))}
            </div>
            <div>
              {cardsData.slice(-2).map((item, index) => (
              <Card
                key={index}
                image={item.image}
                title={item.title}
                text={item.text}
                button={item.button}
              />
            ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SectionOneHome