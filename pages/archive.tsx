import Image from "next/image";
import Head from "next/head";
import Link from "next/link";
import { FiArrowLeft, FiArrowUpRight } from "react-icons/fi";
import { links } from "../constant/links";
import styles from "../styles/Project.module.css";

const projects = [
  {
    name: "Mabakotarot",
    image: "mabakotarot",
    description: "Compare headlines from Israeli news sites captured at the same moment.",
    repo: "mabakotarot",
  },
  {
    name: "Pokedex",
    image: "pokedex",
    description: "Search Pokémon by name, filter by type, and build a collection.",
    repo: "react-pokedex",
  },
  {
    name: "KTM",
    image: "ticket-manager",
    description: "Kosta’s Ticket Manager, a searchable queue for managing support requests.",
    repo: "ticket-manager",
  },
  {
    name: "Countrivia",
    image: "countrivia",
    description: "A timed geography quiz built with Michael Efraim. Three lives and a database of country facts.",
    repo: "trivia-sql",
  },
];

export default function Archive() {
  return (
    <>
      <Head>
        <title>Project archive — Kosta Kirov</title>
        <meta name="description" content="Four early projects by Kosta Kirov, from news scraping to a geography quiz." />
        <meta property="og:title" content="Project archive — Kosta Kirov" />
      </Head>
      <div className={styles.introduction}>
        <Link href="/#work" className="textLink"><FiArrowLeft aria-hidden="true" /> Selected work</Link>
        <h1>Project archive<span className="accent">.</span></h1>
        <p>Some of my first web projects. Each one links to the original code on GitHub.</p>
      </div>
      <div className={styles.archive}>
        {projects.map(({ name, image, description, repo }) => (
          <a key={repo} href={`${links.github}/${repo}`}>
            <Image src={`/${image}.png`} width={144} height={96} alt="" />
            <div>
              <h2>{name}</h2>
              <p>{description}</p>
            </div>
            <FiArrowUpRight aria-hidden="true" />
          </a>
        ))}
      </div>
    </>
  );
}
