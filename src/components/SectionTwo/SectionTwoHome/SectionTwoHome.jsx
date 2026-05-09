import Card from "../../Cards/Card";
import styles from "./SectionTwoHome.module.css"
const CardData = [
    {
        title: "01",
        title1: "Requirment",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit. "

    }
    ,
    {
        title: "02",
        title1: "UI/UX Desing",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit. "

    }
    ,
    {
        title: "03",
        title1: "Prototype",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit. "

    }
    ,
    {
        title: "04",
        title1: "Development",
        text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Lorem ipsum dolor sit amet consectetur adipisicing elit. "

    }
]
function SectionTwoHome() {
    return (
        <div className={styles.SectionTwoHome}>
            <div className={`continar ${styles.SectionTwoHomeDiv}`}>
                <div className={styles.SectionTwoHomeDivDiv}>
                    {
                        CardData.slice(0,2).map((item, index) => (
                            <Card
                                key={index}
                                title={item.title}
                                title2={item.title1}
                                text={item.text}
                            />
                        )

                        )}
                </div>
                <div className={styles.SectionTwoHomeDivDiv}>
                        {
                        CardData.slice(-2).map((item, index) => (
                            <Card
                                key={index}
                                title={item.title}
                                title2={item.title1}
                                text={item.text}
                            />
                        )

                        )}
                </div>
            </div>
        </div>
    )
}

export default SectionTwoHome