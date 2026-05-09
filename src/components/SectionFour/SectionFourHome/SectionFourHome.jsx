import styles from "./SectionFourHome.module.css"
import img3 from '../../../image/ctaThumb1_1.webp'
import { VscArrowRight, VscArrowLeft } from "react-icons/vsc";
import Card2 from "../../Cards/Card2/Card2";
import img from "../../../image/testiThumb3_1.webp"
import img1 from "../../../image/blogProfile1_2.webp"
import img2 from "../../../image/blogProfile1_3.webp"
const dataCard2 = [
    {
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit commodi dignissimos neque aut adipisci ",
        image: img,
        name: "Kristin Watson",
        jop: "Web Designer",
    }
    ,
    {
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit commodi dignissimos neque aut adipisci ",
        image: img1,
        name: "Kristin Watson",
        jop: "Web Designer",
    }
    ,
    {
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Suscipit commodi dignissimos neque aut adipisci ",
        image: img2,
        name: "Kristin Watson",
        jop: "Web Designer",
    }
]
function SectionFourHome() {
    return (
        <div className={styles.SectionFourHome}>
            <div className={styles.startSectionFourHome}>
                <div className={`continar ${styles.startSectionFourHomeDiv}`}>
                    <img src={img3} alt="" />
                    <div>
                        <p><VscArrowLeft />  CONTACTUS  <VscArrowRight /></p>
                        <h3>24/7 Expert Hosting Support Our Customers Love </h3>
                    </div>
                    <button>
                        TALK TO A SPECIALIST ➜
                    </button>
                </div>
            </div>
            <div className={styles.EndSectionFourHome}>
                <p><VscArrowLeft />  TESTIMONIALS  <VscArrowRight /></p>
                <h1> Our Latest Client Feedback</h1>
                <div className={styles.SectionFourHomeCard2}>{
                    dataCard2.map((item, index) =>
                    (
                        <Card2
                            key={index}
                            text={item.text}
                            name={item.name}
                            image={item.image}
                            jop={item.jop}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}

export default SectionFourHome