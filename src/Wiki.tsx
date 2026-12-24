import {
  Children,
  cloneElement,
  isValidElement,
  ReactNode,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  FiArrowUp,
  FiArrowUpRight,
  FiBookOpen,
  FiChevronDown,
  FiChevronUp,
  FiList,
  FiPrinter,
  FiSearch,
} from "react-icons/fi";
import { profile } from "./directory";
import "./wiki.css";

const chapters = [
  {
    id: "early-life",
    title: "School days & first ranks",
    body: (
      <>
        <p>
          Abdul’s story starts in the classroom. At Nisha Matric Hr. Sec. School he finished 10th standard
          (SSLC) with 471/500 and was honored with the Best Student Award for 2022–2023. At Good Luck Matric
          Hr. Sec. School he scored 589/600 in 12th standard (HSC) in 2025 — including a centum in
          Mathematics three times — and secured district first rank in the Math–Biology group.
        </p>
        <p>
          That mix of maths and curiosity carried straight into engineering: he is now a 2nd-year B.Tech
          student in Artificial Intelligence &amp; Data Science at Shiv Nadar University, Kelambakkam.
        </p>
      </>
    ),
  },
  {
    id: "early-deeds",
    title: "Mobile and web development",
    body: (
      <>
        <p>
          Abdul’s projects often start with a real community that needs a simple tool. Patients need one
          health identity they can carry everywhere. A campus community needs a calm way to schedule
          Ramadan food. A farmer needs automation that does not demand an engineering degree.
        </p>
        <p>
          The resulting tools include{" "}
          <a href="/projects?project=hks-health">HKS, a healthcare platform</a> with a unique HUID for
          every patient, a <a href="/projects?project=ramadan-food-app">Ramadan food app</a> for SSN/SNU
          Muslims, and an <a href="/projects?project=agricultural-automation">ESP32 farm automation system</a>.
          In progress: a student-friendly Moodle LMS extension with a better UI.
        </p>
      </>
    ),
  },
  {
    id: "research",
    title: "Data & cybersecurity",
    body: (
      <>
        <p>
          In data, Abdul turns raw numbers into decisions — Python, NumPy, Pandas and SQL for analysis,
          Power BI and Tableau for visualisation, and statistics underneath it all. His{" "}
          <a href="/projects?project=data-dashboards">data dashboards</a> collect that work in one place.
        </p>
        <p>
          In security, he focuses on web application penetration testing — attack and defense on Linux,
          with Burp Suite, ZAP, Nmap, Wireshark, Metasploit and Kali Linux in the toolbox. He has reported
          critical vulnerabilities on government websites to CERT-In through responsible disclosure, and
          won the Shingeki CTF 2026. Certificates so far include{" "}
          <a href="/scholar#wifi-pentesting-101">Certified Wi-Fi Pentesting 101</a> and a{" "}
          <a href="/scholar#pe-reverse-engineering">PE format &amp; reverse-engineering workshop</a>.
        </p>
        <p>
          The AI thread runs alongside both: a 5-Day AI Agents Intensive with Kaggle &amp; Google, an AI
          Tools Workshop, and Gemini Academy 2025 sit in his{" "}
          <a href="/scholar">certificates list</a>.
        </p>
      </>
    ),
  },
  {
    id: "legacy",
    title: "The portfolio",
    body: (
      <>
        <p>
          Abdul built this portfolio around the familiar ritual of opening a browser to look something up,
          then forgetting why. A search bar leads to projects, an inbox receives mail from several
          unreliable narrators, and a browser-based <a href="/lab">3D laboratory</a> lets visitors tie a
          knot in a perfectly good tube. This edition adapts Jasur Shukurov’s Google-inspired portfolio
          template.
          <sup>
            <a href="#ref-1">[1]</a>
          </sup>
        </p>
      </>
    ),
  },
  {
    id: "trivia",
    title: "Trivia",
    body: (
      <>
        <ul>
          <li>
            The <a href="/email">inbox</a> includes a message from the future. Its advice remains
            unverified.
          </li>
          <li>
            Search for <a href="/?egg=roll">do a barrel roll</a> to test the aerodynamic properties of a web
            page.
          </li>
          <li>
            The paper plane above Abdul’s name has a <a href="/?egg=flight">daily mail route</a>. Finishing
            the trip leaves a receipt in the fictional inbox.
          </li>
          <li>
            Search <a href="/projects">Projects</a> for “pentest”, “HUID” or “Ramadan” — the local search
            understands aliases.
          </li>
          <li>
            All the places on the <a href="/maps">map</a> are part of a geography game.
          </li>
        </ul>
      </>
    ),
  },
  {
    id: "references",
    title: "References and further reading",
    body: (
      <>
        <ol>
          <li id="ref-1">
            <a href="/projects">Project archive</a>, including technical summaries and app screenshots.
          </li>
          <li>
            <a href="/stack">Index of technologies</a> used in the projects.
          </li>
          <li>
            <a href="/scholar">Certificates &amp; achievements</a>, from Kaggle to Kongu Engineering College.
          </li>
          <li>
            <a href={profile.github} rel="noreferrer">
              Source code on GitHub <FiArrowUpRight aria-hidden="true" />
            </a>
          </li>
        </ol>
      </>
    ),
  },
];

const infobox = (
  <aside className="wiki-bio" aria-label="Abdul Rahuman M at a glance">
    <strong>Abdul Rahuman M</strong>
    <svg viewBox="0 0 250 130" aria-hidden="true">
      <g fill="none" stroke="currentColor" opacity=".38">
        <circle cx="125" cy="65" r="55" />
        <ellipse cx="125" cy="65" rx="35" ry="55" />
        <ellipse cx="125" cy="65" rx="14" ry="55" />
        <path d="M70 65h110m-104-25h98M76 90h98M94 20h62M94 110h62" />
        <ellipse cx="125" cy="65" rx="105" ry="25" transform="rotate(-19 125 65)" />
      </g>
      <path d="M52 31h14m-7-7v14m127 62h12m-6-6v12" stroke="currentColor" strokeWidth="2" />
      <circle fill="#eb5644" cx="42" cy="78" r="4" />
      <circle fill="#edb21d" cx="183" cy="25" r="5" />
      <circle fill="#30a66a" cx="91" cy="101" r="3" />
      <text
        x="122"
        y="87"
        fontSize="67"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fontWeight="bold"
        textAnchor="middle"
        letterSpacing="-5"
        fill="currentColor"
        stroke="var(--wiki-paper)"
        strokeWidth="6"
        paintOrder="stroke"
      >
        AR
      </text>
    </svg>
    <dl>
      <dt>Occupation</dt>
      <dd>B.Tech AI &amp; DS student</dd>
      <dt>Tools</dt>
      <dd>
        <a href="/stack">React, Django, Python</a>
      </dd>
      <dt>Fields</dt>
      <dd>
        <a href="#research">Data analytics</a>, full-stack web development, web penetration testing
      </dd>
      <dt>Location</dt>
      <dd>Tirunelveli, Tamil Nadu, India</dd>
      <dt>Languages</dt>
      <dd>English (professional) · Tamil (native)</dd>
      <dt>Work</dt>
      <dd>
        <a href="/projects">Project archive</a>
      </dd>
    </dl>
  </aside>
);

const article = (
  <>
    <div className="wiki-lead">
      {infobox}
      <div>
        <p>
          <strong>Abdul Rahuman M</strong> is a B.Tech Artificial Intelligence &amp; Data Science student at
          Shiv Nadar University who builds full-stack web applications, data dashboards and cybersecurity
          projects. His work ranges from <a href="/projects?project=hks-health">HKS, a healthcare SaaS
          platform</a> with a unique HUID for every patient, to a{" "}
          <a href="/projects?project=ramadan-food-app">Ramadan food app</a> for a campus community.
        </p>
        <p>
          This entry covers his <a href="#early-deeds">software projects</a> and{" "}
          <a href="#research">data &amp; security work</a>. For the shorter version, see the{" "}
          <a href="/resume">résumé</a>; for certificates, see{" "}
          <a href="/scholar">Certificates</a>. For a significantly less reliable source, consult the{" "}
          <a href="/chat">portfolio assistant</a>.
        </p>
      </div>
    </div>
    {chapters.map(({ id, title, body }) => (
      <section key={id} aria-labelledby={id}>
        <h2 id={id}>{title}</h2>
        {body}
      </section>
    ))}
    <div className="wiki-categories">
      <strong>Categories</strong>
      <a href="#early-deeds">Web development</a>
      <a href="#research">Data &amp; cybersecurity</a>
      <a href="#trivia">Easter eggs</a>
    </div>
  </>
);

// Walk the static article only, keeping links and formatting intact when marking text.
function findMatches(query: string) {
  if (!query) return { content: article, count: 0 };
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp("(" + escaped + ")", "gi");
  let count = 0;
  function visit(children: ReactNode): ReactNode {
    return Children.map(children, (child) => {
      if (typeof child === "string") {
        return child.split(pattern).map((part, index) =>
          index % 2 ? (
            <mark key={index} data-match={count++}>
              {part}
            </mark>
          ) : (
            part
          ),
        );
      }
      if (!isValidElement<{ children?: ReactNode }>(child) || !child.props.children || child.type === "svg")
        return child;
      return cloneElement(child, {}, visit(child.props.children));
    });
  }
  const content = visit(article);
  return { content, count };
}

const sizes = ["Small", "Standard", "Large"];

export default function Wiki() {
  const [size, setSize] = useState("Standard");
  const [query, setQuery] = useState("");
  const [match, setMatch] = useState(-1);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("article");
  const body = useRef<HTMLElement>(null);
  const { content, count } = useMemo(() => findMatches(query.trim()), [query]);

  useEffect(() => {
    const target = document.getElementById(window.location.hash.slice(1));
    if (target && body.current?.contains(target)) target.scrollIntoView();
  }, []);

  useEffect(() => {
    function track() {
      const headings = body.current?.querySelectorAll("h2") || [];
      let section = "article";
      headings.forEach((h) => {
        if (h.getBoundingClientRect().top < 155) section = h.id;
      });
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
        // The final headings may be too close to the end to reach the sticky toolbar.
        const last = document.getElementById(window.location.hash.slice(1));
        const title = last?.closest("section")?.querySelector("h2");
        section = title && title.getBoundingClientRect().top >= 55 ? title.id : "references";
      }
      setActive(section);
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    window.addEventListener("hashchange", track);
    window.addEventListener("resize", track);
    return () => {
      window.removeEventListener("scroll", track);
      window.removeEventListener("hashchange", track);
      window.removeEventListener("resize", track);
    };
  }, [query, size]);

  function updateQuery(value: string) {
    body.current?.querySelector("mark.current")?.classList.remove("current");
    setQuery(value);
    setMatch(-1);
  }

  function jump(step: number) {
    if (!count) return;
    const next = match < 0 && step < 0 ? count - 1 : (match + step + count) % count;
    body.current?.querySelector("mark.current")?.classList.remove("current");
    const node = body.current?.querySelector(`mark[data-match="${next}"]`);
    node?.classList.add("current");
    node?.scrollIntoView({ block: "center" });
    setMatch(next);
  }

  return (
    <div className="wiki" id="article">
      <div className="wiki-title">
        <h1>Abdul Rahuman M</h1>
        <span>
          <FiBookOpen aria-hidden="true" /> From Fakipedia, the portfolio encyclopedia
        </span>
      </div>
      <div className="wiki-tools">
        <form
          role="search"
          aria-label="Article"
          onSubmit={(event) => {
            event.preventDefault();
            jump(1);
          }}
        >
          <FiSearch aria-hidden="true" />
          <input
            type="search"
            aria-label="Search this article"
            placeholder="Search this article"
            value={query}
            maxLength={80}
            onChange={(event) => updateQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") updateQuery("");
              if (event.key === "Enter" && event.shiftKey) {
                event.preventDefault();
                jump(-1);
              }
            }}
          />
          <span role="status">
            {query.trim() &&
              (match < 0
                ? count
                  ? count + (count === 1 ? " match" : " matches")
                  : "No matches"
                : match + 1 + " of " + count)}
          </span>
          <button type="button" aria-label="Previous match" disabled={!count} onClick={() => jump(-1)}>
            <FiChevronUp />
          </button>
          <button type="submit" aria-label="Next match" disabled={!count}>
            <FiChevronDown />
          </button>
        </form>
        <div role="group" aria-label="Article tools">
          {sizes.map((label) => (
            <button
              key={label}
              type="button"
              aria-label={label + " text"}
              aria-pressed={size === label}
              title={label + " text"}
              onClick={() => setSize(label)}
            >
              A
            </button>
          ))}
          <button type="button" aria-label="Print article" onClick={() => window.print()}>
            <FiPrinter aria-hidden="true" />
            Print
          </button>
        </div>
      </div>
      <div className="wiki-layout">
        <nav className="wiki-toc" aria-label="Table of contents">
          <button
            type="button"
            aria-controls="wiki-links"
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            <FiList />
            Contents
            <FiChevronDown />
          </button>
          <strong>Contents</strong>
          <ul id="wiki-links" className={open ? "expanded" : ""}>
            {[{ id: "article", title: "Introduction" }, ...chapters].map(({ id, title }) => (
              <li key={id}>
                <a href={"#" + id} aria-current={active === id ? "location" : undefined}>
                  {title}
                </a>
              </li>
            ))}
          </ul>
          <a href="#article">
            <FiArrowUp aria-hidden="true" /> Back to top
          </a>
        </nav>
        <article ref={body} className="wiki-copy" data-size={size} aria-label="Biography">
          {content}
        </article>
      </div>
    </div>
  );
}
