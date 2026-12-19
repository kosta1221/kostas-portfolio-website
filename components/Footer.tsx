import { useState } from "react";
import { FiArrowUp, FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import { links } from "../constant/links";

export default function Footer() {
  const [notice, setNotice] = useState("");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(links.email);
      setNotice("Copied");
    } catch {
      setNotice("Select the address to copy it");
    }
    window.setTimeout(() => setNotice(""), 2500);
  }

  return (
    <footer id="contact">
      <div className="contact">
        <h2>Get in touch<span className="accent">.</span></h2>
        <div className="address">
          <a href={`mailto:${links.email}`}>{links.email} <FiArrowUpRight aria-hidden="true" /></a>
          <button type="button" onClick={copyEmail} aria-label="Copy email address" title="Copy address">
            {notice === "Copied" ? <FiCheck /> : <FiCopy />}
          </button>
          <span className="copyNotice" role="status">{notice}</span>
        </div>
      </div>
      <div className="colophon">
        <span>© {new Date().getFullYear()} Kosta Kirov</span>
        <div className="footerLinks">
          <a href={links.github}>GitHub</a>
          <a href={links.linkedIn}>LinkedIn</a>
          <a href={links.medium}>Medium</a>
        </div>
        <a href="#top" className="backTop">Back to top <FiArrowUp aria-hidden="true" /></a>
      </div>
    </footer>
  );
}
