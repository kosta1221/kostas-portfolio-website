import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import { links } from "../constant/links";
import ProfileSection from "../section/ProfileSection";
import ProjectsSection from "../section/ProjectsSection";
import styles from "../styles/Home.module.css";

const title = "Kosta Kirov — Backend Lead at SentinelOne";
const description =
  "I lead backend development for Singularity Hyperautomation at SentinelOne. My personal projects include Philosophy Map and seekers.";

export default function Home() {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
      </Head>

      <ProfileSection />
      <ProjectsSection />

      <section id="writing" className="section" aria-labelledby="writing-title">
        <div className="sectionHeading">
          <h2 id="writing-title">Writing</h2>
          <a className="textLink" href={links.medium}>
            Medium <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className={styles.writing}>
          <Link href="/philosophy-map#notes">
            <span className="label">Project notes</span>
            <h3>How do you put a philosophical argument on a map?</h3>
            <FiArrowRight aria-hidden="true" />
          </Link>
          <a href={links.article}>
            <span className="label">Engineering</span>
            <h3>Running Puppeteer in an AWS Lambda container</h3>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
      </section>

      <section id="about" className={`section ${styles.about}`} aria-labelledby="about-title">
        <div>
          <h2 id="about-title">About me</h2>
          <p>
            I’m a software engineer based in Israel. I joined a SOAR startup as a founding engineer, building tools that
            help security teams automate their response to alerts.
          </p>
          <p>
            Our product became SentinelOne’s <a href={links.hyperautomation}>Singularity Hyperautomation</a>. I’ve
            worked on it for over three years and now lead backend development.
          </p>
          <p>
            My personal projects often start with a question. Who’s up for a walk nearby? That’s the idea behind
            seekers. And how do I keep track of a debate between philosophers who lived centuries apart? That one took a
            map.
          </p>
          <a className="textLink" href={links.linkedIn}>
            More on LinkedIn <FiArrowUpRight aria-hidden="true" />
          </a>
        </div>
        <div className={styles.portrait}>
          <Image src="/kosta-kirov.webp" width={945} height={1323} alt="Kosta Kirov" unoptimized />
        </div>
      </section>
    </>
  );
}
