import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { FiArrowDown, FiMail } from "react-icons/fi";
import { links } from "../constant/links";
import styles from "../styles/Home.module.css";

export default function ProfileSection() {
  return (
    <section className={styles.hero} aria-labelledby="name">
      <div className={styles.intro}>
        <div className="eyebrow">Backend lead at SentinelOne</div>
        <h1 id="name">Kosta Kirov<span className="accent">.</span></h1>
        <p>
          I build apps and the cloud infrastructure behind them.
          Lately, I’ve been turning a philosophy podcast into an{" "}
          <Link href="/philosophy-map">interactive map</Link>.
        </p>
        <div className={styles.actions}>
          <a href="#work" className="primary">View my work <FiArrowDown aria-hidden="true" /></a>
          <div className={styles.socials}>
            <a href={links.github} aria-label="GitHub" title="GitHub"><FaGithub /></a>
            <a href={links.linkedIn} aria-label="LinkedIn" title="LinkedIn"><FaLinkedin /></a>
            <a href={`mailto:${links.email}`} aria-label="Email Kosta" title="Email"><FiMail /></a>
          </div>
        </div>
      </div>
      <Image
        className={styles.philosopher}
        src="/philosopher.webp"
        alt=""
        width={1402}
        height={1122}
        unoptimized
        preload
      />
    </section>
  );
}
