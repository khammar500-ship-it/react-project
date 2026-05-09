import styles from "./SectionHeaderAbout.module.css"
import img from '../../../image/line-element.webp'
import img1 from '../../../image/element.webp'
function SectionHeaderAbout() {
    return (
        <div className={styles.SectionHeaderAbout}>
            <img className={styles.img1SectionHeaderAbout} src={img1} alt="" />
            <div>
                <h1>About Us</h1>
                <p>Home About Us</p>
            </div>
            <img className={styles.img2SectionHeaderAbout}src={img} alt="" />
        </div>
    )
}

export default SectionHeaderAbout