import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import GreekCoast from "../components/GreekCoast";
import { links } from "../constant/links";
import styles from "../styles/Home.module.css";

function MobileAppCover() {
  const sizes = "(max-width: 760px) 32vw, (max-width: 1440px) 15vw, 205px";
  return (
    <div className={`${styles.cover} ${styles.seekers}`} aria-hidden="true">
      <div className={styles.phones}>
        <div className={styles.device}>
          <Image sizes={sizes} src="/seekers-for-you-light.webp" width={720} height={1561} alt="" />
        </div>
        <div className={styles.device}>
          <Image sizes={sizes} src="/seekers-map-light.webp" width={720} height={1561} alt="" />
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection() {
  return (
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="sectionHeading">
        <h2 id="work-title">Selected work</h2>
        <Link className="textLink" href="/archive">View archive <FiArrowRight aria-hidden="true" /></Link>
      </div>
      <div className={styles.projects}>
        <Link href="/philosophy-map" className={styles.project}>
          <div className={`${styles.cover} ${styles.map}`}><GreekCoast /></div>
          <h3>Philosophy Map <FiArrowRight aria-hidden="true" /></h3>
          <p>An illustrated companion to <em>Philosophize This!</em> Follow ideas across ancient Greece, China, and India.</p>
        </Link>
        <a href={links.seekers} className={styles.project}>
          <MobileAppCover />
          <h3>seekers <FiArrowUpRight aria-hidden="true" /></h3>
          <p>A mobile app for finding people nearby to join you for a coffee, a run, or a walk by the sea.</p>
        </a>
      </div>
    </section>
  );
}
