import Link from "next/link";
import { FiArrowUpRight, FiMoon, FiSun } from "react-icons/fi";

function toggleTheme() {
  const root = document.documentElement;
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {
    // The current page can still change themes when storage is disabled.
  }
}

export default function NavBar() {
  return (
    <header className="header">
      <Link href="/" aria-label="Kosta Kirov home" className="mark">
        <svg aria-hidden="true" viewBox="0 0 56 40" width="52" height="38">
          <path fill="currentColor" d="M1 5h7v13L20 5h9L15.2 19.4 29.5 35H20L8 21.4V35H1zM35.6 5h9L31 19.4 45.4 35h-9.6L22 19.5z" />
          <circle cx="51" cy="31.5" r="3.8" fill="var(--accent)" />
        </svg>
      </Link>
      <nav aria-label="Main">
        <Link href="/#work">Work</Link>
        <Link href="/#writing">Writing</Link>
        <Link href="/#about">About</Link>
        <a href="#contact" className="contactLink">
          <span className="wideLabel">Get in touch</span>
          <span className="compactLabel">Contact</span>
          <FiArrowUpRight size={18} aria-hidden="true" />
        </a>
      </nav>
      <button type="button" className="theme" aria-label="Toggle light and dark theme" onClick={toggleTheme}>
        <FiMoon className="moon" size={20} />
        <FiSun className="sun" size={21} />
      </button>
    </header>
  );
}
