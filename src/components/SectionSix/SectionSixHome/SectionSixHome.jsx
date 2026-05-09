import styles from "./SectionSixHome.module.css"
import img from "../../../image/ctaThumb.webp"

function SectionSixHome() {
    return (
        <div className={styles.SectionSixHome}>
            <div className={styles.SectionSixHomeDiv1} >
                <div className={`continar ${styles.headSectionSixHome}`}>
                    <img src={img} alt="" />
                    <h2>Stay Connectrd With Cutting Eage It</h2>
                    <button>TALK TO A SPECIALIST ➜</button>
                </div>
            </div>
        </div>
    )
}

export default SectionSixHome