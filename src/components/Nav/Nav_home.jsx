import styles from "./Nav.module.css";
import logo from "../../image/logo.svg";
import { useState, useEffect } from "react";
import { IoIosSearch } from "react-icons/io";
import { FaCartShopping, FaBars } from "react-icons/fa6";
import { FaTimes } from "react-icons/fa";
import { NavLink } from "react-router-dom";
function Nav_home() {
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
    <div className={styles.FatherNavHome}>
      <nav className={`continar ${styles.NavOnHome}`}>
        <div>
          <img src={logo} alt="logo" />
        </div>

        <ul className={`${styles.linksOnHome} ${open ? styles.showMenu : ""}`}>
          <li><NavLink to="/" end className={({isActive})=>isActive ? styles.active : ""}>Home</NavLink></li>
          <li><NavLink to="/about" className={({isActive})=>isActive ? styles.active : ""}>About</NavLink></li>
          <li><NavLink to="/">Services</NavLink></li>
          <li><NavLink to="/">Pages</NavLink></li>
          <li><NavLink to="/">Blog</NavLink></li>
          <li><NavLink to="/contact" className={({isActive})=>isActive ? styles.active : ""}>Contact</NavLink></li>
        </ul>
        <div className={styles.icons}>
          <IoIosSearch size={25} />
          <FaCartShopping size={25} />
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
    </div>
  );
}

export default Nav_home;

