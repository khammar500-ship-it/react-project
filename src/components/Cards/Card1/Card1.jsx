import styles from "./Card1.module.css"
import { FaCheckCircle, } from "react-icons/fa";
import { FaTimesCircle } from "react-icons/fa";
import { FaQuestionCircle } from "react-icons/fa";

function Card1({ title, price, Month, image, Features, btnCard1 }) {
    return (
        <div className={styles.Card1}>
            <div className={styles.HeadCard1}>
                <div className={styles.HeadCard1Div}>
                    <div>
                        {title && <h3> {title} </h3>}
                    </div>
                    <div>
                        {price && <h1>{price}</h1>}
                        {Month && <p>{Month}</p>}
                    </div>
                </div>
                <div>
                    {image && <img src={image} alt="" />}
                </div>
            </div>
            <div className={styles.mainCard1}>
                {Features?.map((item, index) => (
                    <div key={index}>
                        <p>
                            {item.type === "check" ? <FaCheckCircle /> : <FaTimesCircle />}
                            {item.text}
                        </p>
                        <FaQuestionCircle />
                    </div>
                ))}
            </div>
            <div>
                {btnCard1 && <button>{btnCard1}</button>}
            </div>
        </div>
    )
}

export default Card1