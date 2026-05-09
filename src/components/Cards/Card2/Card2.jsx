import styles from "./Card2.module.css"
import React from 'react'
import { FaStar, FaRegStar, FaQuoteRight } from "react-icons/fa"

function Card2({ text, image, name, jop}) {
    return (
        <div className={styles.Card2}>
            <div>
                <FaStar size={20} color="gold" />
                <FaStar size={20} color="gold" />
                <FaStar size={20} color="gold" />
                <FaStar size={20} color="gold" />
                <FaRegStar size={20} color="gold" />
            </div>
            {text && <p>{text}</p>}
            <div className={styles.endCard2}>
                <div >
                    {image && <img src={image} alt="" />}
                    <div>
                        {name && <h3>{name}</h3>}
                        {jop && <p>{jop}</p>}
                    </div>
                </div>
                <FaQuoteRight className={styles.FaQ} size={30} color="bisque"/>
            </div>
        </div>
    )
}

export default Card2