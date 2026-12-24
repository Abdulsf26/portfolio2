import { FiDownload, FiPrinter } from "react-icons/fi";
import { Glyph } from "../../Apps";
import { PROJECTS } from "../../data/projects";
import { roles, experience } from "../../data/experience";
import { certifications } from "../../data/research";
import { profile } from "../../directory";
import "./resume.css";

export default function Resume() {
  return (
    <section className="docs">
      <div className="docs-bar">
        <Glyph name="resume" />
        <span>Résumé</span>
        <button type="button" className="action" onClick={() => window.print()}>
          <FiPrinter aria-hidden="true" /> Print
        </button>
        <a className="primary action" href="/resume.pdf" download="Abdul-Rahuman-Resume.pdf">
          <FiDownload aria-hidden="true" /> Download PDF
        </a>
      </div>
      <article className="sheet">
        <h1>{profile.name}</h1>
        <p className="sheet-title">{profile.title}</p>
        <div className="contact-line">
          <a href={"mailto:" + profile.email}>{profile.email}</a>
          <a href={"tel:" + profile.phone.replace(/\s/g, "")}>{profile.phone}</a>
          <span>{profile.location}</span>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={profile.github}>GitHub</a>
          <a href={profile.website}>abdulhks.devs.dev</a>
        </div>
        <p>
          B.Tech Artificial Intelligence and Data Science student (2025–2029) at Shiv Nadar University
          Chennai, specializing in cybersecurity, penetration testing and data analytics. Shingeki CTF 2026
          winner and CTF finalist; reported critical vulnerabilities in government websites to CERT-In
          through responsible disclosure.
        </p>
        <h2>Experience</h2>
        {experience.map(({ employer, title, dates, detail }) => (
          <section className="sheet-role" key={employer + dates}>
            <h3>{employer}</h3>
            <span>{dates}</span>
            <strong>{title}</strong>
            <p>{detail}</p>
          </section>
        ))}
        <h2>Education</h2>
        {roles.map(({ employer, title, dates, detail, attachment }) => (
          <section className="sheet-role" key={employer + dates}>
            <h3>{employer}</h3>
            <span>{dates}</span>
            <strong>{title}</strong>
            <p>{detail}</p>
            {attachment && (
              <figure className="sheet-attachment">
                <a
                  href={attachment.pdf}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open the full school newsletter (PDF)"
                  title="Open the full newsletter (PDF)"
                >
                  <img
                    src={attachment.image}
                    alt="Page 5 of the Good Luck school newsletter (May Edition 2025): State Board 12th examination result — M. Abdul Rahuman, school first, 589/600"
                    loading="lazy"
                  />
                </a>
                <figcaption>{attachment.caption}</figcaption>
              </figure>
            )}
          </section>
        ))}
        <h2>Selected projects</h2>
        {PROJECTS.filter((p) => p.featured).map((p) => (
          <div className="sheet-project" key={p.id}>
            <h3>
              <a href={"/projects?project=" + p.id}>{p.title}</a>
            </h3>{" "}
            <span>{p.summary}</span>
          </div>
        ))}
        <h2>Certificates &amp; achievements</h2>
        <ul className="sheet-papers">
          {certifications.map((cert) => (
            <li key={cert.id}>
              <a href={"/scholar#" + cert.id}>{cert.title}</a> <span>{cert.issuer} · {cert.date.slice(0, 4)}</span>
            </li>
          ))}
        </ul>
        <h2>Technical skills</h2>
        <p>
          Programming: Python, Java, C, C++, JavaScript, SQL, Bash scripting · Data &amp; AI: machine
          learning, data analysis, Pandas, NumPy, Scikit-Learn, Power BI, Tableau, Power Query, DAX, prompt
          engineering · Web &amp; databases: React, Node.js, Spring Boot, Django, REST APIs, HTML, CSS,
          MySQL, MongoDB · Security: Kali Linux, Burp Suite, Ghidra, Wireshark, penetration testing, malware
          analysis · Systems &amp; hardware: Linux, Git, GitHub, ESP32, STM32 · Core CS: DSA, OOP, operating
          systems, DBMS.
        </p>
        <h2>Languages</h2>
        <p>English (professional) · Tamil (native)</p>
      </article>
    </section>
  );
}
