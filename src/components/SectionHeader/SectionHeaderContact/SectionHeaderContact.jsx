import styles from "./SectionHeaderContact.module.css"
import img from '../../../image/line-element.webp'
import img1 from '../../../image/element.webp'
function SectionHeaderContact() {
    return (
        <div className={styles.SectionHeaderContact}>
            <img className={styles.img1SectionHeaderContact} src={img1} alt="" />
            <div>
                <h1>Contact Us</h1>
                <p>Home Contact Us</p>
            </div>
            <img className={styles.img2SectionHeaderContact}src={img} alt="" />
        </div>
    )
}

export default SectionHeaderContact