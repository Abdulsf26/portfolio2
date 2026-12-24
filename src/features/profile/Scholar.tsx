import { useEffect, useState, type MouseEvent } from "react";
import { FiArrowUpRight, FiCheck, FiCopy } from "react-icons/fi";
import { Glyph } from "../../Apps";
import { certifications, citation, Certification } from "../../data/research";
import { profile } from "../../directory";
import "./scholar.css";

const NEWSLETTER_PDF = "/newsletter/good-luck-newsletter-may-2025.pdf";
const NEWSLETTER_PAGE5 = "/newsletter/page-5-12th-result.webp";

function Illustration({ security }: { security: boolean }) {
  return (
    <svg
      className="paper-art"
      viewBox="0 0 240 174"
      aria-hidden="true"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {security ? (
        <>
          <rect width="240" height="174" fill="#ffe9e5" />
          <path d="M0 129 240 28m-240 121L240 48M0 169 240 68M0 109 240 8" stroke="#ffd5cc" />
          <g stroke="#8a2b1d" strokeWidth="2.5">
            <path d="M120 24 168 42v40c0 34-20 58-48 70-28-12-48-36-48-70V42Z" fill="#f4584a" />
            <path d="M120 24v128c-28-12-48-36-48-70V42Z" fill="#e03e30" />
            <path d="m99 88 14 14 28-30" stroke="#fff" strokeWidth="6" />
          </g>
          <circle cx="192" cy="42" r="16" fill="#ffd23e" stroke="#8a2b1d" strokeWidth="2.5" />
          <path d="M192 32v10l7 5" stroke="#8a2b1d" strokeWidth="3" />
        </>
      ) : (
        <>
          <rect width="240" height="174" fill="#e0edff" />
          <path d="M0 129 240 28m-240 121L240 48M0 169 240 68M0 109 240 8" stroke="#cbdfff" />
          <g stroke="#173862" strokeWidth="2.5">
            <rect x="34" y="32" width="82" height="112" rx="9" fill="#2457ac" transform="rotate(-11 75 88)" />
            <g className="paper-code">
              <rect x="40" y="33" width="82" height="112" rx="9" fill="white" />
              <path d="M67 53 56 62l11 8m27-17 11 9-11 8m-9-20-9 24" stroke="#226cea" strokeWidth="4" />
              {[88, 101, 114, 127].map((y, i) => (
                <path key={y} d={"M56 " + y + "h14m8 0h" + (i % 2 ? 18 : 28)} strokeWidth="4" />
              ))}
            </g>
            <path d="M131 85h26m-7-8 7 8-7 8" strokeWidth="3.5" />
            <rect x="168" y="61" width="46" height="57" rx="7" fill="#5890fa" />
            <rect x="168" y="56" width="46" height="57" rx="7" fill="#ffcf44" />
            <path d="M187 56v9h8v8h-8v8h8v8h-8" strokeWidth="3" />
            <rect x="184" y="85" width="14" height="14" rx="4" fill="white" />
          </g>
        </>
      )}
    </svg>
  );
}

function CertEntry({ cert }: { cert: Certification }) {
  const [status, setStatus] = useState<"idle" | "copied" | "select">("idle");
  const text = citation(cert);
  const date = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(cert.date));
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setStatus("copied");
    } catch {
      setStatus("select");
    }
  }
  // "View certificate" opens the original source link; if the popup is
  // blocked, fall back to the locally hosted copy automatically.
  function openOriginal(e: MouseEvent<HTMLAnchorElement>) {
    if (!cert.originalUrl || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0)
      return;
    e.preventDefault();
    const w = window.open(cert.originalUrl, "_blank");
    if (w) w.opener = null;
    else if (cert.certificateUrl) window.open(cert.certificateUrl, "_blank");
  }
  return (
    <article className="paper-entry" id={cert.id} aria-labelledby={cert.id + "-title"} tabIndex={-1}>
      {cert.certificateUrl ? (
        <a
          className="cert-photo-link"
          href={cert.certificateUrl}
          target="_blank"
          rel="noreferrer"
          aria-label={`View full-size certificate: ${cert.title}`}
          title="View full-size certificate"
        >
          <img
            className="cert-photo"
            src={cert.certificateUrl}
            alt={`${cert.title} certificate — ${cert.issuer}`}
            loading="lazy"
          />
        </a>
      ) : (
        <Illustration security={cert.topic.toLowerCase().includes("cyber")} />
      )}
      <div>
        <p className="paper-topic">{cert.topic}</p>
        <h2 id={cert.id + "-title"}>{cert.title}</h2>
        <p className="paper-byline">
          {cert.issuer} · <time dateTime={cert.date}>{date}</time>
        </p>
        <p className="paper-description">{cert.description}</p>
        <div className="paper-actions">
          {cert.certificateUrl && (
            <>
              <a
                href={cert.originalUrl ?? cert.certificateUrl}
                target="_blank"
                rel="noreferrer"
                onClick={openOriginal}
              >
                View certificate <FiArrowUpRight aria-hidden="true" />
              </a>
              {cert.originalUrl && (
                <a href={cert.certificateUrl} target="_blank" rel="noreferrer">
                  Local copy
                </a>
              )}
            </>
          )}
          {cert.docUrl && (
            <a href={cert.docUrl} target="_blank" rel="noreferrer">
              Disclosure record (PDF) <FiArrowUpRight aria-hidden="true" />
            </a>
          )}
          {cert.videoUrl && (
            <a href={cert.videoUrl} target="_blank" rel="noreferrer">
              Watch PoC video <FiArrowUpRight aria-hidden="true" />
            </a>
          )}
          {cert.websiteUrl && (
            <a href={cert.websiteUrl} target="_blank" rel="noreferrer">
              Visit website <FiArrowUpRight aria-hidden="true" />
            </a>
          )}
          <button type="button" onClick={copy} aria-live="polite">
            {status === "copied" ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
            {status === "copied" ? "Copied" : "Copy reference"}
          </button>
          {status === "select" && (
            <span role="status">Copy the reference from the address line above.</span>
          )}
        </div>
        {cert.photos && (
          <div className="cert-photos" aria-label={`Photos: ${cert.title}`}>
            {cert.photos.map((src) => (
              <a
                key={src}
                href={src}
                target="_blank"
                rel="noreferrer"
                title="Open full-size photo"
                aria-label={`Open full-size photo: ${cert.title}`}
              >
                <img
                  src={src}
                  alt={`${cert.title} — event photo`}
                  loading="lazy"
                />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Scholar() {
  useEffect(() => {
    const followLink = () => {
      const cert = certifications.find((c) => "#" + c.id === location.hash);
      if (!cert) return;
      const article = document.getElementById(cert.id);
      article?.focus({ preventScroll: true });
      article?.scrollIntoView({ block: "nearest", behavior: "instant" });
    };
    followLink();
    window.addEventListener("hashchange", followLink);
    return () => window.removeEventListener("hashchange", followLink);
  }, []);
  return (
    <section className="scholar">
      <div className="scholar-heading">
        <Glyph name="scholar" />
        <h1>Certificates</h1>
      </div>
      <div className="scholar-intro">
        <p>Workshops, courses &amp; achievements</p>
        <a href={profile.github}>
          More on GitHub <FiArrowUpRight aria-hidden="true" />
        </a>
      </div>
      <article className="paper-entry" id="newsletter-12th-result">
        <a
          className="cert-photo-link"
          href={NEWSLETTER_PDF}
          target="_blank"
          rel="noreferrer"
          aria-label="Open the full school newsletter (PDF): page 5, State Board 12th examination result"
          title="Open the full newsletter (PDF)"
        >
          <img
            className="cert-photo"
            src={NEWSLETTER_PAGE5}
            alt="Page 5 of the Good Luck school newsletter (May Edition 2025): M. Abdul Rahuman, school first, 589/600"
            loading="lazy"
          />
        </a>
        <div>
          <p className="paper-topic">In the news · School newsletter</p>
          <h2>State Board 12th Examination Result — School First, 589/600</h2>
          <p className="paper-byline">
            Good Luck Matric Hr. Sec. School · May Edition 2025
          </p>
          <p className="paper-description">
            The school newsletter congratulates the “shining stars” of the 2024–25 State Board
            Class 12 examination: M. Abdul Rahman secured first position with an outstanding score
            of 589 out of 600, ahead of B. Subiksha (586) and R.G. Dhanuja (582). Page 5 carries
            the full result poster with subject-wise marks. Tap the page to open the complete
            33-page newsletter PDF.
          </p>
          <div className="paper-actions">
            <a href={NEWSLETTER_PDF} target="_blank" rel="noreferrer">
              Read the full newsletter (PDF) <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </div>
      </article>
      {certifications.map((cert) => (
        <CertEntry key={cert.id} cert={cert} />
      ))}
      <a href="/resume" className="scholar-resume">
        <Glyph name="resume" /> View résumé <FiArrowUpRight aria-hidden="true" />
      </a>
    </section>
  );
}
