import { ImGift } from "react-icons/im"
import styles from "./Card4.module.css"
import { VscArrowRight } from "react-icons/vsc";
function Card4({ image, category, date, title, image1, author, }) {
  return (
    <div className={styles.Card4}>
      <div className={styles.ImgOfCard4}>
        {image && <img src={image} alt="" />}
      </div>

      <div className={styles.bodyCard4}>
        <div className={styles.startbodyCard4}>
          <div>
            {category && <p>{category}</p>}
          </div>
          {date && <p>{date}</p>}
        </div>
        {title && <h2>{title}</h2>}
        <div></div>
        <div className={styles.endbodyCard4}>
          <div>
            {image1&&<img src={image1} alt="" />}
            <div>
              {author&&<h3>{author}</h3>}
              <p>Co,Founder</p>
            </div>

          </div>
          <button>
            <VscArrowRight />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Card4