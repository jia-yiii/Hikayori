import { Link } from "react-router-dom";
import style from "@/components/layout/footer.module.scss";
import { IconBrandInstagram } from "@tabler/icons-react";

function Navbar() {
  return (
    <main className={`bar ${style.footer}`}>
      <section className="container pt-12 mt-12">
        <div className="d-flex justify-content-center align-items-center">
          <Link className="fs-3 font-en-medium" to="/">
            Hikayori
          </Link>
          <Link className="mx-2" to="https://www.instagram.com/">
            <IconBrandInstagram stroke={2} />
          </Link>
        </div>
      </section>
      <div className="d-flex justify-content-center font-en-light pb-6">
        <small className="fs-6">
          &copy; 2026 ～ ∞ - Hikayori,, All Rights Reserved
        </small>
      </div>
    </main>
  );
}

export default Navbar;
