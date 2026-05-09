import styles from "./SectionThreeAbout.module.css"
import { IoMailOutline } from "react-icons/io5";
import { MdOutlinePermPhoneMsg } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";

function SectionThreeAbout() {
    return (
        <div className={styles.SectionThreeAbout}>
            
            <div className={styles.bodySectionThreeAbout}>
                <div className={`continar ${styles.DivbodySectionThreeAbout}`}>
 
                        <div className={styles.LocationSectionThreeAbout}>

                            <div className={styles.IconOnSectionThreeAbout}>
                                <FaMapMarkerAlt size={40} />
                            </div>
                            <div>
                                <p>Address</p>
                                <h2>4648 Rocky Road Philadelphia PA</h2>
                            </div>
                        </div>

                    <div className={styles.lineOnbodySectionThreeAbout}></div>

                        <div className={styles.EmailOnSectionThreeAbout}>
                            <div className={styles.IconOnSectionThreeAbout}>
                                <IoMailOutline size={40} />
                            </div>
                            <div>
                                <p>Send Email</p>
                                <h2>info@exmple.com</h2>
                            </div>
                        </div>
                 
                    <div className={styles.lineOnbodySectionThreeAbout}></div>
                    <div className={styles.phoneOnSectionThreeAbout}>
                        <div className={styles.IconOnSectionThreeAbout}>
                            <MdOutlinePermPhoneMsg size={40} />
                        </div>
                        <div >
                            <p>Call Emergency</p>
                            <h2>+88 0123 654 99</h2>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SectionThreeAbout