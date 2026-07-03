import { Link } from "react-router-dom";
import style from "@/components/layout/navbar.module.scss";

function Navbar() {
  return (
    <nav className={style.navbar}>
      <div className={`${style.navbarContainer} container`}>
        <Link className={`${style.brand} font-en-medium fs-3`} to="/">
          Hikayori
        </Link>

        <div className={`${style.navbarMenu}`}>
          <ul className={style.navList}>
            <li>
              <Link className={style.navLink} aria-current="page" to="/guide">
                日和指南
              </Link>
            </li>

            <li>
              <Link className={style.navLink} to="/pds">
                款式選集
              </Link>
            </li>

            <li>
              <Link className={style.navLink} to="/order">
                開始訂製
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
