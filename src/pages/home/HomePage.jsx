import styles from "@/pages/home/home.module.scss";
import { Link } from "react-router-dom";
import section1 from "@/assets/home/section1.jpg";
import section2 from "@/assets/home/section2.jpg";
import { IconSparklesFilled } from "@tabler/icons-react";

function HomePage() {
  return (
    <main>
      <section className={`${styles.homeHero} section`}>
        <div className={`container ${styles.homeHeroContent} h-100`}>
          <div className="d-flex flex-column gap-4 mt-auto">
            <h1 className={`${styles.homeHeroTitle} font-en`}>
              Hikayori | 慕光日和
            </h1>
            <div className={styles.homeHeroDesc}>
              <p>
                — 光がそっと寄り添う日々
                <i className="mb-5"> / 光輕輕陪伴的日子</i>
              </p>
              <p>為你的日常留下柔軟的光 ✧</p>
            </div>

            <div className={styles.homeHeroActions}>
              <Link className="btn btn-brand-filled btn-brand-lg" to="/guide">
                了解穿戴甲
              </Link>
              <Link className="btn btn-brand-outline btn-brand-lg" to="/pds">
                開始挑款
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="container">
        <section className={`${styles.brandIntro} section row `}>
          <div className={`col-6 ${styles.section1}`}>
            <img src={section1} alt="section1" className="h-100" />
          </div>
          <div className="d-flex flex-column justify-content-center align-items-start gap-8 col-6">
            <h2 className="fs-1 ms-12 font-en-medium">Hikayori</h2>
            <div className="d-flex flex-column gap-10 fs-5 ms-12">
              <p>誕生於一個很簡單的想法──</p>
              <div className="d-flex flex-column align-items-center gap-6 ms-12">
                <p>希望每個人都能在日常中，</p>
                <p>找到柔軟、溫暖、輕盈的光。</p>
              </div>
            </div>
          </div>
        </section>

        <section className={`${styles.homePreview} section row`}>
          <div className="col-6 d-flex flex-column align-items-center justfy-content-center gap-8 px-12">
            <div className="mt-6 fs-5 d-flex flex-column align-items-center justfy-content-center gap-2">
              <p>
                在 <span className="font-en fs-4">Hikayori</span>
              </p>
              <p>每一副款式都是用心製作的</p>
            </div>

            <div className="d-flex flex-column align-items-start justfy-content-center gap-1">
              <p className="fs-5 ms-6 ps-4">我們做的不只是穿戴甲，而是：</p>
              <div className="ms-10 fs-5 d-flex flex-column">
                <p>
                  <IconSparklesFilled /> 一抬手就被療癒的細節
                </p>
                <p>
                  <IconSparklesFilled /> 不張揚卻能陪伴任何場合的顏色
                </p>
                <p>
                  <IconSparklesFilled /> 像微光一樣貼心的小小美好
                </p>
                <p>
                  <IconSparklesFilled /> 比流行更重要的{" "}
                  <span className="fw-bold">舒服感</span>
                </p>
              </div>
            </div>

            <div className="mt-3 fs-5 d-flex flex-column align-items-center justfy-content-center gap-2">
              <p>讓你在忙碌之餘</p>
              <p className="fw-bold text-c-1">也能留下屬於自己的美好</p>
            </div>
          </div>
          <div className={`d-flex flex-column col-6`}>
            <div className={styles.section2}>
              <img src={section2} alt="section2" />
            </div>
          </div>
        </section>

        <section className={`${styles.homeFlow} section`}>
          <div className="container">
            <h2 className="section-title mb-10">讓喜歡，從這四個步驟開始</h2>
            <div className={styles.flowGrid}>
              <article className={styles.flowCard}>
                <span className={styles.flowCardNum}>01</span>
                <br />
                <Link
                  className="btn btn-brand-text fs-4 fw-bold mb-2"
                  to="/guide"
                >
                  認識自己
                </Link>
                <p>找到最適合的尺寸，是每一次舒適配戴的開始</p>
              </article>

              <article className={styles.flowCard}>
                <span className={styles.flowCardNum}>02</span>
                <br />
                <Link
                  className="btn btn-brand-text fs-4 fw-bold mb-2"
                  to="/pds"
                >
                  遇見喜歡的樣子
                </Link>
                <p>依照自己的日常、心情與喜歡的風格，挑選讓你心動的穿戴甲</p>
              </article>

              <article className={styles.flowCard}>
                <span className={styles.flowCardNum}>03</span>
                <br />
                <Link
                  className="btn btn-brand-text fs-4 fw-bold mb-2"
                  to="/order"
                >
                  留下你的需求
                </Link>
                <p>填寫尺寸、款式以及想客製的小細節，讓我們更了解你的期待</p>
              </article>

              <article className={styles.flowCard}>
                <span className={styles.flowCardNum}>04</span>
                <br />
                <Link
                  className="btn btn-brand-text fs-4 fw-bold mb-2"
                  to="/order"
                >
                  把快樂帶回家
                </Link>
                <p>
                  完成諮詢表格後，將內容傳送給我們，將為你製作專屬的日常光景 ✧
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className={`${styles.homeCta} section`}>
          <div className={`container ${styles.homeCtaBox}`}>
            <div className="d-flex flex-column justify-content-center align-items-center">
              <h4 className="fw-bold fs-4">
                <p>願柔光陪伴每一天，願美好停留在指尖</p>
              </h4>
              <p className="fw-bold fs-4">
                願 <span className="font-en-medium fs-3">Hikayori</span> ——
                成為你簡單而喜歡的日常
              </p>
            </div>

            <Link to="/order" className="btn btn-brand-filled btn-brand-lg">
              開始訂製
            </Link>
          </div>
        </section>
      </section>
    </main>
  );
}

export default HomePage;
