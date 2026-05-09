import styles from './SectionOneContact.module.css'
import { IoMailOutline } from "react-icons/io5";
import { MdOutlinePermPhoneMsg } from "react-icons/md";
import { FaMapMarkerAlt } from "react-icons/fa";
import img from '../../../image/video.webp'
function SectionOneContact() {
    return (
        <div className={`continar ${styles.SectionOneContact}`}>
            <div className={styles.LeftSectionOneContact}>
                <div className={styles.bodyLeftSectionOneContact}>
                    <div className={styles.CollOnbodyLeftSectionOneContact}>
                        <div className={styles.IconOnbodyLeftSectionOneContact}>
                            <MdOutlinePermPhoneMsg size={40} />
                        </div>
                        <div>
                            <p> Call Us7/24</p>
                            <h3>+208-555-0112</h3>
                        </div>
                    </div>
                    <div className={styles.lineOnbodyLeftSectionOneContact}></div>
                    <div className={styles.MailOnbodyLeftSectionOneContact}>
                        <div className={styles.IconOnbodyLeftSectionOneContact}>
                            <IoMailOutline size={40} />
                        </div>
                        <div>
                            <p>Make a Quote</p>
                            <h3>Infoech@gmail.com</h3>
                        </div>
                    </div>
                    <div className={styles.lineOnbodyLeftSectionOneContact}></div>
                    <div className={styles.LocationOnbodyLeftSectionOneContact}>
                        <div className={styles.IconOnbodyLeftSectionOneContact}>
                            <FaMapMarkerAlt size={40} />
                        </div>
                        <div>
                            <p>Location</p>
                            <h3>4517 Washington ave.</h3>
                        </div>
                    </div>

                </div>
                <div className={styles.imgLeftSectionOneContact}>
                    <img src={img} alt="" />
                </div>
            </div>
            <div className={styles.RightSectionOneContact}>
                <h1>Ready to Get Started?</h1>
                <div className={styles.GroupInputOnRightSectionOneContact}>
                    <form className={styles.FormOnContact} action="">
                        <div className={styles.InputFormOnContact}>
                            <div>
                                <h3>Your Name*</h3>
                                <input type="text" />
                            </div>
                            <div>
                                <h3>Your Email*</h3>
                                <input type="text" />
                            </div>
                        </div>
                        <div>
                            <h3>Write Message*</h3>
                            <textarea></textarea>
                        </div>
                        <button>Send Massage ➜</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default SectionOneContact