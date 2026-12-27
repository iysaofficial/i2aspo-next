import Image from "next/image";
import Link from "next/link";
import { useStatusDaftar } from "@/lib/pendaftaran";

export default function MainHero() {
  const status = useStatusDaftar();
  return (
    <>
      <section className="main-hero">
        <div className="main-hero-bgpattern" />
        <div className="main-hero-container">
          <div className="main-hero-row">
            <div className="main-hero-col">
              <h1 className="main-hero-title">
                Indonesia International Applied Science Project Olympiad
              </h1>
              <div className="main-hero-btns">
                {status === "buka" ? (
                  <Link href="/registration/homeregist" className="main-hero-btn">
                    Register for I2ASPO 2027&nbsp;<span aria-hidden>→</span>
                  </Link>
                ) : (
                  <span className="main-hero-btn" style={{ cursor: "default", visibility: status ? "visible" : "hidden" }}>
                    {status === "tutup" ? "Registration Closed" : "Coming Soon 2027"}
                  </span>
                )}
                <a
                  href="https://drive.google.com/drive/folders/1DADiqHJT_I9OH9LFaT1J65Mo2zBsW9Hb?usp=sharing"
                  target="_blank"
                  className="main-hero-btn"
                >
                  Guide Book 2026&nbsp;<span aria-hidden>→</span>
                </a>
                {/* <a
                  href="https://drive.google.com/file/d/1xhm1O3RwZKEj4WFhLZHvOmqx4aJXwURB/view?usp=sharing"
                  target="_blank"
                  className="main-hero-btn"
                >
                  Trip & Tour Package 2025&nbsp;<span aria-hidden>→</span>
                </a> */}
              </div>
            </div>
            <div className="main-hero-img-col">
              <Image
                src="/assets/img/hero.png"
                alt="Hero Illustration"
                width={750}
                height={750}
                priority
                className="main-hero-img"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
