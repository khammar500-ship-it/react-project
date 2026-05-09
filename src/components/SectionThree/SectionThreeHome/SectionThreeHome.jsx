import Card1 from "../../Cards/Card1/Card1";
import styles from "./SectionThreeHome.module.css"
import { VscArrowRight, VscArrowLeft } from "react-icons/vsc";
import { useState } from 'react';
import img from '../../../image/pricingIcon1_2.svg'
import img1 from '../../../image/pricingIcon1_1.svg'
import img2 from '../../../image/pricingShape1_1.webp'
import img3 from '../../../image/pricingShape1_2.webp'
const cardData = [
    {
        title: "Regular Plans",
        price: "$49",
        Month: "/Month",
        image: img1,
        Features: [
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "cross" },
            { text: "100 GB SSD Storage", type: "cross" },
        ],
        btnCard1: "GET STARTED NOW ➜"
    },
    {
        title: "Regular Plans",
        price: "$49",
        Month: "/Month",
        image: img1,
        Features: [
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "cross" },
            { text: "100 GB SSD Storage", type: "cross" },
        ],
        btnCard1: "GET STARTED NOW ➜"
    },
    {
        title: "Regular Plans",
        price: "$49",
        Month: "/Month",
        image: img1,
        Features: [
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "check" },
            { text: "100 GB SSD Storage", type: "cross" },
            { text: "100 GB SSD Storage", type: "cross" },
        ],
        btnCard1: "GET STARTED NOW ➜"
    }

]

function SectionThreeHome() {
    const [active, setActive] = useState(1);

    return (
        <div className={`continar ${styles.SectionThreeHome}`}>
            <div className={styles.HeadSectionThreeHome}>
                <p><VscArrowLeft />  OUR PRICING  <VscArrowRight /></p>
                <h1>Our Awesome Pricing Plans</h1>
                <div>
                    <div className={styles.btnHeadSectionThreeHome}>
                        <button
                            className={active === 1 ? styles.btnIsActive : styles.btnIsnNormal}
                            onClick={() => setActive(1)}
                        >
                            Monthly
                        </button>

                        <button
                            className={active === 2 ? styles.btnIsActive : styles.btnIsnNormal}
                            onClick={() => setActive(2)}
                        >
                            Yearly
                        </button>
                    </div>
                    <img src={img} alt="" />
                    <p>Save25%</p>
                </div>
            </div>

            <div className={styles.SectionThreeHomeGropCard}>{
                cardData.map((item, index) => (
                    <Card1
                        key={index}
                        title={item.title}
                        price={item.price}
                        Month={item.Month}
                        image={item.image}
                        Features={item.Features}
                        btnCard1={item.btnCard1}/>
                )
                )}
            </div>

            <div className={styles.SectionThreeHomeImg}>
                <img src={img2} alt="" />
            </div>
            <div className={styles.SectionThreeHomeImg2}>
                <img src={img3} alt="" />
            </div>
        </div>
    )
}

export default SectionThreeHome