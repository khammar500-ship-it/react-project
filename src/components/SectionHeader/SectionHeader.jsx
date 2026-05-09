import styles from "./SectionHeader.module.css";
import img1 from "../../image/heroThumb1_1.webp";
import img3 from "../../image/profileShape1_1.webp"
import img5 from "../../image/heroShape1_3.webp"
import { FaCheck } from 'react-icons/fa';

function SectionHeader() {
   return (

      <div>
         <div className={styles.SectionHeaderHome}>
            <div className={styles.DivLeft} >
               <div className={styles.DivLeftTop}>
                  <div className={styles.DivLeftTopDiv1}><p>➜ Eveything You Need To Creata A Website</p></div>
                  <h1>Business Innovation With It Services Expertise</h1>
                  <div className={styles.div4p}>
                     <div>
                        <p><FaCheck color="white" /> Deployment and Support</p>
                        <p><FaCheck color="white" /> Discovery and Analysis</p>
                     </div>
                     <div>
                        <p><FaCheck color="white" />Flexibility and Adaptabillity </p>
                        <p><FaCheck color="white" />Compititive Advantage</p>
                     </div>
                  </div>
                  <button className={styles.btnSectionHeader}>
                     GET STARTED ➜
                  </button>
               </div>

               <div className={styles.DivLeftButtom}>
                  <div>
                     <p>Trutipilop</p>
                     <div>
                        <img src={img3} alt="" />
                        <p>450+ revlews</p>
                     </div>
                  </div>
                  <div className={styles.DivLeftButtomEmpty}></div>
                  <div>
                     <p>Google</p>
                     <div>
                        <img src={img3} alt="" />
                        <p>450+ revlews</p>
                     </div>
                  </div>
               </div>
            </div>
            <div className={styles.bgimg}>
               <div className={styles.DivRightPossitionTop}>Solation</div>
               <img className={styles.img1} src={img1} alt="" />
               <div className={styles.DivRightPossitionBottom}>Teachology</div>
            </div>
         </div>
         <div className={styles.imgCircle}>
            <div> <img src={img5} alt="" /></div>
         </div>
      </div>
   )
}

export default SectionHeader