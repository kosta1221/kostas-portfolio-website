import Head from "next/head";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from "react-icons/fi";
import GreekCoast from "../components/GreekCoast";
import { links } from "../constant/links";
import { stops } from "../constant/stops";
import styles from "../styles/Project.module.css";

function MapPreview() {
  const [index, setIndex] = useState(0);
  const [choices, setChoices] = useState<Record<number, number>>({});
  const response = useRef<HTMLParagraphElement>(null);
  const stop = stops[index];
  const answer = choices[index];

  useEffect(() => {
    if (response.current?.textContent) response.current.scrollIntoView({ block: "nearest" });
  }, [choices]);

  return (
    <section id="preview" className={styles.preview} aria-label="Explore ancient Greece">
      <GreekCoast active={index} onSelect={setIndex} />
      <div className={styles.reader}>
        <div className={styles.controls}>
          <span className="label">Ancient Greece · {index + 1} / {stops.length}</span>
          <button type="button" aria-label="Previous philosopher" onClick={() => setIndex((index + stops.length - 1) % stops.length)}>
            <FiArrowLeft />
          </button>
          <button type="button" aria-label="Next philosopher" onClick={() => setIndex((index + 1) % stops.length)}>
            <FiArrowRight />
          </button>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h2>{stop.title}</h2>
          <p>{stop.summary}</p>
          <p className={styles.question}>{stop.question}</p>
        </div>
        <div className={styles.answers}>
          {stop.answers.map(([option], i) => (
            <button
              type="button"
              key={option}
              aria-pressed={answer === i}
              onClick={() => setChoices({ ...choices, [index]: i })}
            >
              {option}
            </button>
          ))}
        </div>
        <p ref={response} aria-live="polite" className={styles.response}>{stop.answers[answer]?.[1]}</p>
        <a className="textLink" href={`https://www.philosophizethis.org/podcast/${stop.episode}`}>
          Listen to the episode <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

const title = "Philosophy Map — Kosta Kirov";
const description = "An illustrated listening companion to Philosophize This! Try three thought experiments on an imagined coast in ancient Greece.";

export default function PhilosophyMap() {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" key="image" content="https://kostak.tech/greek-coast.webp" />
      </Head>
      <div className={styles.introduction}>
        <Link href="/#work" className="textLink"><FiArrowLeft aria-hidden="true" /> Selected work</Link>
        <h1>Philosophy Map<span className="accent">.</span></h1>
        <p>
          An illustrated companion to Stephen West’s <em>Philosophize This!</em>
          {" "}Choose a landmark below to try a thought experiment.
        </p>
        <a className={`primary ${styles.openMap}`} href={links.philosophyMap}>
          Open the full map <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <MapPreview />
      <article className={styles.notes} id="notes">
        <div>
          <div className="eyebrow">Project notes</div>
          <h2>How do you put a philosophical argument on a map?</h2>
        </div>
        <div>
          <p>
            Start with a river. Put Heraclitus on the bank, watching the water pass.
            Then give Parmenides a stone on a hill overlooking that same river.
            One asks how anything can stay the same through change. The other asks
            how change is possible at all.
          </p>
          <p>
            The interesting part of the map is the path between them. Halfway
            along it, the river freezes. Is it still a river? Whichever answer you
            pick, the next question changes one detail to see if your reasoning holds.
          </p>
          <p>
            That’s why the geography is imaginary. I can put two arguments within
            walking distance of each other, even when their authors lived far apart.
            The stone and the river give me a way to remember the disagreement long
            after the episode ends.
          </p>
          <p>
            The full project follows the first nine episodes across Greece, China, and
            northern India. As you listen, the mist lifts from the landscape. You can
            leave a note on a path and come back to it when a later idea gives you a
            reason to change your mind.
          </p>
          <a className="textLink" href={links.philosophyMap}>Open the full map <FiArrowUpRight aria-hidden="true" /></a>
        </div>
      </article>
    </>
  );
}
