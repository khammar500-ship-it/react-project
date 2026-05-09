import styles from "./FooterHome.module.css";

function FooterHome() {
  return (
    <div className={styles.FooterHome}>
        <p><span>©</span>All Copyright 2024 by Extech</p>
        <div>
            <p>Terms & Condition</p>
            <p>Privacy Policy</p>
        </div>
    </div>
  )
}

export default FooterHome