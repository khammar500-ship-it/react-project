import styles from './SectionOneAbout.module.css'
import img from "../../../image/asterisk.svg"
function SectionOneAbout() {
  return (
    <div className={styles.SectionOneAbout}>
        <img src={img}alt="" />
        <h1>Cyber Security</h1>
        <img src={img}alt="" />
        <h1 className={styles.SectionOneAbout1}>IT Solution</h1>
        <img className={styles.SectionOneAbout1} src={img}alt="" />
        <h1  className={styles.SectionOneAbout1}>Technoligy</h1>
        <img className={styles.SectionOneAbout1} src={img}alt="" />
        <h1  className={styles.SectionOneAbout1}>Data Security</h1>
        <img className={styles.SectionOneAbout1}src={img}alt="" />
    </div>
  )
}

export default SectionOneAbout