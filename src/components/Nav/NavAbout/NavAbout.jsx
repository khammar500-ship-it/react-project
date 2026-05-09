import styles from "./NavAbout.module.css"
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { FaBars } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import { IoIosSearch } from "react-icons/io";
import img from "../../../image/plane.webp"
import logo from "../../../image/logo.svg";
function NavAbout() {
    const [open, setOpen] = useState(false);
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 950) {
                setOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);
    return (
        <nav className={styles.NavAbout}>
            <img className={styles.NavAboutImage} src={img} alt="" />
            <img src={logo} alt="" />

            <ul className={`${styles.linksOnHome} ${open ? styles.showMenu : ""}`}>
                <li><NavLink to="/" end className={({ isActive }) => isActive ? styles.active : ""}>Home</NavLink></li>
                <li><NavLink to="/about" className={({ isActive }) => isActive ? styles.active : ""}>About</NavLink></li>
                <li><NavLink to="/">Services</NavLink></li>
                <li><NavLink to="/">Pages</NavLink></li>
                <li><NavLink to="/">Blog</NavLink></li>
                <li><NavLink to="/contact" className={({ isActive }) => isActive ? styles.active : ""}>Contact</NavLink></li>
            </ul>
            <div className={styles.icons}>
                <IoIosSearch size={25} />
                <button
                    className={styles.menuBtn}
                    onClick={() => setOpen(!open)}
                >
                    {open ? <FaTimes /> : <FaBars />}
                </button>
            </div>
            <button className={styles.btn}>
                GET A QUOTE ➜
            </button>
        </nav>
    )
}

export default NavAbout