import img2 from '../../image/logo2.svg'
import { FaInstagram, FaFacebookF, FaTwitter, FaYoutube } from "react-icons/fa";
import img3 from "../../image/footerThumb1_1.webp"
import img4 from "../../image/footerThumb1_2.webp"
import { HiOutlineCalendarDateRange } from "react-icons/hi2";
import { FaPhoneAlt } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import styles from "./SectionSeven.module.css"
function SectionSeven() {
    return (
        <div className={styles.SectionSevenHomeDiv2}>
            <div className="continar">
                <div className={styles.bodySectionSevenHome}>
                    <div className={styles.bodySectionSevenHome1}>
                        <div className={styles.Div1bodySectionSevenHome}>
                            <img src={img2} alt="" />
                            <p>
                                Extech Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, quam voluptates tenetur aspernatur quibusdam atque!
                            </p>
                            <div>
                                <a href="https://facebook.com"><FaFacebookF color="white" /></a>
                                <a href="https://twitter.com"><FaTwitter color="white" /></a>
                                <a href="https://youtube.com"><FaYoutube color="white" /></a>
                                <a href="https://instagram.com"><FaInstagram color="white" /></a>
                            </div>
                        </div>

                        <div className={styles.Div2bodySectionSevenHome}>
                            <h3>Quinck</h3>
                            <div className={styles.LineOnSectionSevenHome}></div>
                            <ul>
                                <li>Extech About</li>
                                <li>Our Services</li>
                                <li>Our Blogs</li>
                                <li>FAQ'S</li>
                                <li>Cantact Us</li>
                            </ul>
                        </div>
                    </div>
                    <div className={styles.bodySectionSevenHome2}>
                        <div className={styles.Div3bodySectionSevenHome}>
                            <h3>Recent Posts</h3>
                            <div className={styles.LineOnSectionSevenHome}></div>
                            <div>
                                <img src={img3} alt="" />
                                <div>
                                    <div><HiOutlineCalendarDateRange size={25} />
                                        <p>15th Aprill,2024</p>
                                    </div>
                                    <p>Top 5Most Famous Techology Trend In 2024</p>
                                </div>
                            </div>
                            <div>
                                <img src={img4} alt="" />
                                <div>
                                    <div><HiOutlineCalendarDateRange size={25} />
                                        20th june ,2024
                                    </div>
                                    <p>The Surfimg Man Will Blow Your Mind</p>
                                </div>
                            </div>
                        </div>
                        <div className={styles.Div4bodySectionSevenHome}>
                            <h3>Contact Us</h3>
                            <div className={styles.LineOnSectionSevenHome}></div>
                            <a href=""><MdEmail /> info@example.com</a>
                            <a href=""><FaPhoneAlt /> +208-6666-0112</a>
                            <div className={styles.InputOnsectionSeven}>
                                <input type="text" placeholder="Your email address " />
                                <button>➜</button>
                            </div>
                            <div>
                                <label htmlFor="">
                                    <input type="checkbox" />
                                    <span> I ogree to the <a href="">Privacy Policy</a></span>
                                </label>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SectionSeven