import styles from "./Card.module.css"


function Card({image , title ,title2 , text , button}) {
  return (
    <div className={`continar ${styles.Card}`}>
        {image && <img src={image} alt="" />}
        {title && <h1>{title} </h1>}
        {title2 && <h3>{title2}</h3>}
        {text && <p>{text}</p>}
        {button && <button>{button}</button>}
    </div>
  )
}

export default Card