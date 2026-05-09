import { FaShareAlt } from "react-icons/fa";
import styles from './Card5.module.css'
function Card5({image , name, jop}) {
  return (
    <div className={styles.Card5}>
        <div className={styles.imageCard5}>
            {image && <img src={image} alt=""/>}
        </div>
        <div className={styles.div1Card5}>
            {name && <h2>{name}</h2>}
            {jop && <p>{jop}</p>}
        </div>
        <div className={styles.div2Card5}>
            <FaShareAlt/>
        </div>
    </div>
  )
}

export default Card5