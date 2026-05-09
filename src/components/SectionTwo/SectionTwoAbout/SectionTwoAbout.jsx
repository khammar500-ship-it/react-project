import Card5 from "../../Cards/Card5/Card5";
import styles from './SectionTwoAbout.module.css'
import { GoArrowLeft, GoArrowRight } from "react-icons/go";
import img1 from '../../../image/04.webp'
import img2 from '../../../image/05.webp'
import img3 from '../../../image/06.webp'
import img4 from '../../../image/07.webp'
import img from '../../../image/photo_2024-11-13_21-24-59.jpg'
const cardData = [
    {
        image: img1,
        name: "Masirul Islam",
        jop: "Web Designer"
    }
    ,
    {
        image: img2,
        name: "Masirul Islam",
        jop: "Web Designer"
    }
    ,
    {
        image: img3,
        name: "Masirul Islam",
        jop: "Web Designer"
    }
    ,
    {
        image: img4,
        name: "Masirul Islam",
        jop: "Web Designer"
    }
];
function SectionTwoAbout() {
    return (
        <div className={`continar ${styles.SectionTwoAbout}`}>
            <div className={styles.headSectionTwoAbout}>
                <div>
                    <p><GoArrowLeft />   TEAM MEMBERS   <GoArrowRight /></p>
                    <h2>Our Dedicated Team Members</h2>
                </div>
                <div>
                    <button>All Members ➜</button>
                </div>
            </div>
            <div className={styles.GroupCardOnSectionTwoAbout}>
                {
                    cardData.map((item, index) => (
                        <Card5
                            key={index}
                            image={item.image}
                            name={item.name}
                            jop={item.jop}
                        />
                    )
                    )
                }
            </div>
            <hr />
            <div className={`continar ${styles.headSectionThreeAbout}`}>
                <p>1k + Brands Trust Us</p>
                <img src={img} alt="" />
            </div>
        </div>
    )
}

export default SectionTwoAbout