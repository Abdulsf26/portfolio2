// NotGemini's brain — a tiny local Q&A engine "trained" on this very website.
// Everything it can say is derived from the portfolio's own data (profile,
// projects, résumé education & experience, certificates and gallery counts),
// so its answers stay in sync with the site. No network calls, no API keys.

import { profile, directory, findApp, type AppName } from "../directory";
import {
  PROJECTS,
  PROJECT_CATEGORIES,
  getFeaturedProjects,
  type ProjectItem,
} from "./projects";
import { certifications, matchCertifications } from "./research";
import { experience, roles } from "./experience";
import { searchProjects } from "../search";
import { TECH_GROUPS } from "./techstack";
import { screens } from "../features/projects/screens";

export interface BrainAnswer {
  body: string;
  links: { title: string; path: string }[];
  followUps?: string[];
}

const WHATSAPP = "https://wa.me/qr/BVIMUCZARPVJJ1";
const page = (name: AppName) => ({ title: directory[name].label, path: directory[name].path });
const projectLink = (p: ProjectItem) => ({ title: p.title, path: "/projects?project=" + p.id });
const repoLink = (p: ProjectItem) => ({
  title: "GitHub — " + p.repository,
  path: "https://github.com/Abdulsf26/" + p.repository,
});
const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const wordsOf = (q: string): string[] => q.toLowerCase().match(/[a-z0-9+#]+/g) ?? [];
const shotCount = (p: ProjectItem) => screens[p.id]?.length ?? 0;
const totalShots = Object.values(screens).reduce((n, list) => n + list.length, 0);

// ── Skills (from Abdul's résumé) ────────────────────────────────────────────
const SKILL_GROUPS: Record<string, string[]> = Object.fromEntries(
  TECH_GROUPS.filter((g) => g.id !== "spoken").map((g) => [g.title, g.items.map((i) => i.name)]),
);
const ALIASES: Record<string, string> = {
  js: "javascript",
  node: "node.js",
  nodejs: "node.js",
  reactjs: "react",
  ml: "machine learning",
  powerbi: "power bi",
};
const normTech = (t: string) => {
  const s = t.trim().toLowerCase();
  return ALIASES[s] ?? s;
};
const TECHS = new Map<string, string>(); // norm -> display name
for (const [group, list] of Object.entries(SKILL_GROUPS)) {
  TECHS.set(normTech(group), group);
  for (const t of list) TECHS.set(normTech(t), t);
}
for (const p of PROJECTS) for (const t of p.techStack) if (!TECHS.has(normTech(t))) TECHS.set(normTech(t), t);
for (const [alias, canonical] of Object.entries(ALIASES)) if (TECHS.has(canonical)) TECHS.set(alias, TECHS.get(canonical)!);
const TECH_ENTRIES = [...TECHS.entries()].sort((a, b) => b[0].length - a[0].length);

function techsIn(q: string): string[] {
  const found: string[] = [];
  for (const [norm, display] of TECH_ENTRIES) {
    if (new RegExp(`(?<![a-z0-9])${esc(norm)}(?![a-z0-9])`).test(q)) {
      if (!found.includes(display)) found.push(display);
    }
  }
  return found;
}
const projectsUsing = (tech: string) =>
  PROJECTS.filter((p) => p.techStack.some((t) => normTech(t) === normTech(tech)));
const skillGroupOf = (tech: string) =>
  Object.entries(SKILL_GROUPS).find(([, list]) =>
    list.some((t) => {
      const n = normTech(t);
      const m = normTech(tech);
      return n === m || n.startsWith(m + " ") || n.startsWith(m + "(");
    }),
  )?.[0];

function techListAnswer(tech: string, heading?: string): BrainAnswer {
  const using = projectsUsing(tech);
  const group = skillGroupOf(tech);
  const lines = using.slice(0, 4).map((p) => `• ${p.title} — ${p.summary}`);
  return {
    body:
      (heading ?? `These projects use ${tech}:`) +
      (lines.length ? "\n" + lines.join("\n") : "\nNone of the featured projects use it directly.") +
      (group ? `\n\n${tech} sits in his “${group}” toolkit.` : ""),
    links: [...using.slice(0, 3).map(projectLink), page("projects")],
    followUps: ["What are his skills?", "Show me all his projects"],
  };
}

// ── Project mention matching ────────────────────────────────────────────────
function mentionScores(q: string): { project: ProjectItem; score: number }[] {
  const stop = new Set(["the", "and", "app", "system", "workbench", "personal", "showcase", "automation"]);
  const generic = new Set([...stop, "project", "data", "web", "site"]);
  const qWords = new Set(wordsOf(q));
  return PROJECTS.map((p) => {
    let score = 0;
    for (const part of p.id.split("-")) if (!generic.has(part) && qWords.has(part)) score += 2;
    for (const part of p.repository.toLowerCase().split(/[^a-z0-9]+/)) if (part.length > 2 && !generic.has(part) && qWords.has(part)) score += 2;
    for (const w of wordsOf(p.title)) if (w.length >= 4 && !stop.has(w) && qWords.has(w)) score += 1;
    return { project: p, score };
  }).filter((s) => s.score > 0);
}

function projectAnswer(p: ProjectItem): BrainAnswer {
  const shots = shotCount(p);
  return {
    body:
      `${p.title} — ${p.summary}\n\n${p.description}\n\n` +
      `Built with ${p.techStack.join(", ")}.` +
      (shots ? ` Its gallery here has ${shots} real screenshots.` : ""),
    links: [
      { title: "Open gallery", path: "/projects?project=" + p.id },
      repoLink(p),
      ...(p.website ? [{ title: "Live site", path: p.website }] : []),
    ],
    followUps: ["What other projects has he built?", "What are his skills?"],
  };
}

const CATEGORY_PATTERNS: { slug: string; re: RegExp }[] = [
  { slug: "web", re: /\bweb\b|website|full[- ]?stack/ },
  { slug: "data", re: /\bdata\b/ },
  { slug: "ai", re: /\bai\b|\bml\b|machine learning|artificial intelligence/ },
  { slug: "security", re: /cybersecurity|security|pentest/ },
  { slug: "iot", re: /\biot\b|embedded|esp32|hardware/ },
];

// ── The brain ───────────────────────────────────────────────────────────────
export function answerQuestion(raw: string): BrainAnswer {
  const q = raw.trim().toLowerCase();
  const qWords = wordsOf(q);

  // Meta / smalltalk
  if (/notgemini|who are you|your name|are you (an? )?(ai|bot|model|llm)|what are you|real (ai|gpt|gemini|chatgpt)/.test(q))
    return {
      body: "I'm NotGemini — a tiny assistant that lives inside this portfolio. I'm not connected to any big AI model: everything I know comes from this website itself — Abdul's projects, résumé, certificates and galleries. Ask me who he is, what he knows, or to show you a project.",
      links: [page("wiki"), page("projects")],
      followUps: ["Who is Abdul?", "What are his skills?"],
    };
  if (/\bthank(s| you)\b/.test(q))
    return { body: "Anytime! This is what I'm here for — ask me about his projects, skills or certificates.", links: [page("projects")] };
  if (/\b(bye|goodbye|see you)\b/.test(q))
    return { body: "See you around! If you want to reach Abdul properly, his email and LinkedIn are in the contact answers.", links: [{ title: "Email Abdul", path: "mailto:" + profile.email }, page("linkedin")] };
  if (qWords.length <= 3 && qWords.some((w) => ["hi", "hello", "hey", "hii", "namaste", "vanakkam"].includes(w)))
    return {
      body: `Hi! I'm NotGemini, trained on this very website. Try asking who Abdul is, what skills he has, or about a project like IntentPay or HKS.`,
      links: [page("projects"), page("wiki")],
      followUps: ["Who is Abdul?", "Tell me about IntentPay"],
    };
  if (/\b(eggs?|secrets?|hidden|flight|paper plane|paper route|retro)\b/.test(q))
    return {
      body: "Tap the homepage logo to fly the paper plane. Catch letters, then check your demo inbox for a clue. Or try “goooal” in the home search bar.",
      links: [
        { title: "Play Paper Route", path: "/?egg=flight" },
        { title: "Travel to 1998", path: "/?egg=1998" },
        { title: "Roll the page", path: "/?egg=roll" },
      ],
    };

  // One specific certificate
  const certMatches = matchCertifications(q);
  if (certMatches.length === 1 && !/\bprojects?\b/.test(q) && !/\b(show|list|all|how many)\b/.test(q)) {
    const cert = certMatches[0];
    return {
      body: `${cert.title} — ${cert.issuer} (${cert.date.slice(0, 4)}).\n${cert.description}`,
      links: [{ title: "Read the certificate", path: "/scholar#" + cert.id }],
      followUps: ["How many certificates does he have?", "What CTF achievements does he have?"],
    };
  }

  // Contact details — the real ones
  if (/\be-?mail\b|\bgmail\b/.test(q))
    return {
      body: `Abdul's email is ${profile.email}. It's the fastest way to reach him — the Mail app on this site is just a demo inbox.`,
      links: [
        { title: "Email Abdul", path: "mailto:" + profile.email },
        { title: "LinkedIn", path: profile.linkedin },
      ],
      followUps: ["What's his phone number?", "Is he open to internships?"],
    };
  if (/phone|call him|whatsapp|mobile number/.test(q))
    return {
      body: `You can reach Abdul on ${profile.phone} (call or WhatsApp). He is based in ${profile.location}.`,
      links: [
        { title: "WhatsApp", path: WHATSAPP },
        { title: "Email Abdul", path: "mailto:" + profile.email },
      ],
      followUps: ["What's his email?", "Where does he live?"],
    };
  if (/\bgithub\b/.test(q))
    return {
      body: `Abdul's GitHub is github.com/Abdulsf26 — every project on this site links to its public repository there, screenshots included.`,
      links: [
        { title: "GitHub — Abdulsf26", path: profile.github },
        page("projects"),
      ],
      followUps: ["Show me his projects", "Tell me about IntentPay"],
    };
  if (/linkedin/.test(q))
    return {
      body: `Abdul's LinkedIn is where his professional profile, education and activity live.`,
      links: [{ title: "LinkedIn", path: profile.linkedin }],
      followUps: ["What's his email?", "Is he open to internships?"],
    };
  if (/instagram/.test(q))
    return {
      body: `Abdul's Instagram handle is @sudo_apt_install_kavikko — yes, the sudo apt joke is very on-brand for a Linux person.`,
      links: [{ title: "Instagram", path: profile.instagram }],
      followUps: ["What's his GitHub?", "Who is Abdul?"],
    };
  if (/where.*(live|lives|from|based|located)|location|hometown|which city/.test(q))
    return {
      body: `Abdul is from ${profile.location}. He studies at Shiv Nadar University Chennai, so he splits life between home state Tamil Nadu and Chennai during the semester.`,
      links: [page("resume"), page("wiki")],
      followUps: ["Where does he study?", "How can I contact him?"],
    };

  // Screenshot counts
  if (/\b(screenshots?|photos?|gallery|images?)\b/.test(q)) {
    const mentions = mentionScores(q).sort((a, b) => b.score - a.score);
    if (mentions.length && mentions[0].score > 0 && (mentions.length === 1 || mentions[0].score > mentions[1].score)) {
      const p = mentions[0].project;
      return {
        body: `${p.title} has ${shotCount(p)} real screenshots in its gallery on this site — no illustrations, just the actual app, reports and exports.`,
        links: [projectLink(p)],
        followUps: [`Tell me about ${p.title.split("—")[0].trim()}`, "How many screenshots are there in total?"],
      };
    }
    if (!mentions.length)
      return {
        body: `Across all 11 projects this site shows ${totalShots} real screenshots — live dashboards, repo captures, report pages and app runs. Open any project to browse its gallery.`,
        links: [page("projects")],
        followUps: ["Tell me about IntentPay", "How many projects has he built?"],
      };
  }

  // "Does he know X?"
  const techs = techsIn(q);
  const asksKnow =
    /\b(know|knows|experience|experienced|familiar|good at|worked with|work with|used|use|uses|using|skilled|proficient|learnt|learned)\b/.test(q) ||
    /\bdoes he\b/.test(q);
  if (techs.length && asksKnow) {
    const tech = techs[0];
    if (/\b(projects?|apps?)\b/.test(q)) return techListAnswer(tech, `Projects using ${tech}:`);
    const group = skillGroupOf(tech);
    const using = projectsUsing(tech);
    if (group || using.length) {
      const lines = using.slice(0, 3).map((p) => `• ${p.title} — ${p.summary}`);
      return {
        body:
          `Yes${group ? ` — ${tech} is in his “${group}” toolkit` : ` — ${tech} is part of his toolkit`}.` +
          (using.length ? `\nYou can see it in action here:\n${lines.join("\n")}` : " It's part of his résumé skill set — explore the stack page to see where it fits."),
        links: [...using.slice(0, 3).map(projectLink), page("stack")],
        followUps: ["What are his skills?", `Which projects use ${tech}?`],
      };
    }
    return {
      body: `${tech} isn't in Abdul's toolkit yet. His stack runs Python, Java, C/C++, JavaScript and SQL for languages; Power BI, Tableau, Pandas and Scikit-learn for data; React, Django and Node for the web; and Kali Linux, Burp Suite and Nmap on the security side.`,
      links: [page("stack"), page("resume")],
      followUps: ["What are his skills?", "Does he know Python?"],
    };
  }

  // "Does he know [something unknown]?" — honest no, with his real stack.
  if (asksKnow) {
    const m = q.match(/\b(?:know|knows|use|using|used)\s+(?:about\s+|with\s+)?([a-z][a-z0-9+#.]*)/);
    const cand = m?.[1];
    const skip = new Set(["about", "him", "abdul", "anything", "any", "more", "this", "that", "how", "what", "projects", "project", "apps", "app", "frontend", "backend", "fullstack"]);
    if (cand && cand.length > 2 && !skip.has(cand)) {
      const cap = cand[0].toUpperCase() + cand.slice(1);
      const asWord = new RegExp(`(?<![a-z])${esc(cand)}(?![a-z])`);
      if (
        TECH_GROUPS.some(
          (g) => asWord.test(g.title.toLowerCase()) || g.items.some((i) => asWord.test(i.name.toLowerCase())),
        )
      )
        return {
          body: `Yes — ${cap} is very much part of Abdul's world. It's covered in the Tech Stack groups below; explore them, or ask me for a project that uses it.`,
          links: [page("stack"), page("resume")],
          followUps: ["What are his skills?", "Show me his projects"],
        };
      return {
        body: `${cap} isn't in Abdul's toolkit yet. His stack runs Python, Java, C/C++, JavaScript and SQL for languages; Power BI, Tableau, Pandas and Scikit-learn for data; React, Django and Node for the web; and Kali Linux, Burp Suite and Nmap on the security side.`,
        links: [page("stack"), page("resume")],
        followUps: ["What are his skills?", "Does he know Python?"],
      };
    }
  }

  // Projects by category ("data science projects", "cybersecurity projects"…)
  const catHit = CATEGORY_PATTERNS.find((c) => c.re.test(q) && /\b(projects?|apps?|work|built|made)\b/.test(q));
  if (catHit) {
    const label = PROJECT_CATEGORIES.find((c) => c.slug === catHit.slug)?.label ?? catHit.slug;
    const inCat = PROJECTS.filter((p) => p.category === catHit.slug);
    return {
      body: `${inCat.length} project${inCat.length === 1 ? "" : "s"} under ${label}:\n` + inCat.map((p) => `• ${p.title} — ${p.summary}`).join("\n"),
      links: [{ title: `All ${label} projects`, path: "/projects?category=" + catHit.slug }, ...inCat.slice(0, 3).map(projectLink)],
      followUps: ["Show me all his projects", "What are his skills?"],
    };
  }

  // Projects by technology ("projects using React", "built with Python"…)
  if (techs.length && /\b(projects?|apps?|built|made|using|with)\b/.test(q)) {
    const withStrong = /\b(projects?|apps?)\b/.test(q) || /\b(built|made)\b/.test(q);
    if (withStrong) return techListAnswer(techs[0]);
  }

  // A specific project by name ("tell me about IntentPay", "how does HKS work?")
  const mentions = mentionScores(q).sort((a, b) => b.score - a.score);
  if (mentions.length) {
    const [top, second] = mentions;
    if (!second || top.score > second.score) return projectAnswer(top.project);
    const tied = mentions.filter((m) => m.score === top.score).slice(0, 3);
    return {
      body:
        `That could mean a few of Abdul's projects:\n` +
        tied.map((m) => `• ${m.project.title} — ${m.project.summary}`).join("\n") +
        `\n\nTell me which one you mean and I'll go deep.`,
      links: [...tied.map((m) => projectLink(m.project)), page("projects")],
      followUps: tied.map((m) => `Tell me about ${m.project.title.split("—")[0].trim()}`),
    };
  }

  // ── Scored generic intents ────────────────────────────────────────────────
  const scores: Record<string, number> = {};
  const bump = (key: string, re: RegExp, by = 3) => {
    if (re.test(q)) scores[key] = (scores[key] ?? 0) + by;
  };
  bump("who", /\bwho is\b/);
  bump("who", /about (him|abdul|rahuman|you)/);
  bump("who", /tell me about/);
  bump("who", /\b(bio|biography|introduce|himself)\b/, 2);
  bump("skills", /\bskills?\b/);
  bump("skills", /(tech stack|technologies|expertise|proficien|stack)/, 2);
  bump("skills", /what.*(know|good at)/, 2);
  bump("education", /education/);
  bump("education", /\b(study|studies|studying|student|university|college|degree|school|studied)\b/, 3);
  bump("education", /(hsc|sslc|12th|10th|marks|percentage|\bcgpa\b)/, 2);
  bump("experience", /experience/);
  bump("experience", /\b(worked|employment|intern(ship)? at|job at|career history)\b/, 2);
  bump("hire", /(hire|hiring|open to|looking for|available for|collaborat|freelanc|opportunit)/);
  bump("certs", /\b(certificates?|certifications?|credentials?)\b/, 3);
  bump("certs", /\b(courses?|workshops?|bootcamp|kaggle)\b/, 2);
  bump("achievements", /\b(achievements?|awards?|ctf|capture the flag|winner|won|competitions?|medals?)\b/);
  bump("achievements", /hackathon/, 2);
  bump("projects", /how many projects/, 4);
  bump("projects", /(list|show).*(all |his |abdul'?s )?(projects|apps|work)/, 3);
  bump("projects", /all (his |abdul'?s )?projects/, 3);
  bump("featured", /\b(best|strongest|flagship|featured|impressive|proudest)\b/, 3);
  bump("resume", /\b(résumé|resume|cv)\b/, 4);
  bump("languages", /mother tongue|native language/, 4);
  bump("languages", /\b(speak|speaks|spoken|fluent)\b/, 3);
  bump("languages", /\blanguages?\b/, 2);
  bump("languages", /(tamil|english).*(speak|fluent|native|mother)|(speak|speaks).*(tamil|english)/, 3);
  bump("contact", /(contact|get in touch|socials?|connect with|reach (him|out))/, 3);
  bump("site", /this (site|website|portfolio)/, 2);
  bump("site", /(template|who made|built this|how.*(site|portfolio).*built)/, 3);

  const ORDER = ["who", "skills", "education", "experience", "certs", "achievements", "projects", "featured", "resume", "languages", "hire", "contact", "site"];
  let best: string | null = null;
  let bestScore = 2; // must exceed this
  for (const key of ORDER) {
    const s = scores[key] ?? 0;
    if (s > bestScore) { best = key; bestScore = s; }
  }

  if (best === "who")
    return {
      body:
        `${profile.name} — ${profile.title}. He is based in ${profile.location} and studies B.Tech AI & Data Science at Shiv Nadar University Chennai.\n\n` +
        `He builds full-stack web apps like the HKS healthcare platform, data dashboards over tens of thousands of records, an ML fraud-detection system (IntentPay, F1 0.89), and security tools — including two critical vulnerabilities he reported to CERT-In, India's national emergency response team.`,
      links: [page("wiki"), { title: "GitHub", path: profile.github }, page("linkedin"), page("projects")],
      followUps: ["What are his skills?", "Does he know Python?", "Show me his projects"],
    };
  if (best === "skills")
    return {
      body:
        "Abdul's toolkit, from this site's Tech Stack page:\n" +
        Object.entries(SKILL_GROUPS).map(([g, items]) => `• ${g}: ${items.join(", ")}`).join("\n"),
      links: [page("stack"), page("resume")],
      followUps: ["Does he know Python?", "Which projects use React?", "What cybersecurity skills does he have?"],
    };
  if (best === "education")
    return {
      body:
        "Abdul's education:\n" +
        roles.map((r) => `• ${r.employer} — ${r.title} (${r.dates}). ${r.detail}`).join("\n"),
      links: [page("resume")],
      followUps: ["What is his work experience?", "Download his résumé"],
    };
  if (best === "experience")
    return {
      body:
        "Abdul's work experience:\n" +
        experience.map((e) => `• ${e.employer} — ${e.title} (${e.dates}). ${e.detail}`).join("\n"),
      links: [page("resume")],
      followUps: ["Is he open to internships?", "What are his achievements?"],
    };
  if (best === "hire")
    return {
      body: `Yes — Abdul is a B.Tech student (2025–2029) who actively takes on internships, collaborations and project work across data science, full-stack development and cybersecurity. The fastest route is email (${profile.email}) or LinkedIn; his résumé has the full picture.`,
      links: [
        { title: "Email Abdul", path: "mailto:" + profile.email },
        { title: "LinkedIn", path: profile.linkedin },
        page("resume"),
      ],
      followUps: ["What's his email?", "Show me his best projects"],
    };
  if (best === "certs") {
    if (certMatches.length > 1) {
      const lines = certMatches.slice(0, 5).map((c) => `• ${c.title} — ${c.issuer}`);
      return {
        body: `${certMatches.length} matching certificates:\n${lines.join("\n")}${certMatches.length > 5 ? `\n…and ${certMatches.length - 5} more on the Certificates page.` : ""}`,
        links: [page("scholar")],
        followUps: ["What CTF achievements does he have?", "How many certificates does he have?"],
      };
    }
    const highlights = certifications.filter((c) => /Google|Kaggle|AWS|ADF|Shingeki/i.test(c.title + c.issuer)).slice(0, 5);
    return {
      body:
        `Abdul has ${certifications.length} certificates and achievements listed — including Kaggle × Google's AI Agents course, an AWS workshop, the ADF Bootcamp, and CTF wins and finals. Highlights:\n` +
        highlights.map((c) => `• ${c.title} — ${c.issuer}`).join("\n"),
      links: [page("scholar")],
      followUps: ["What CTF achievements does he have?", "Has he done any cybersecurity certificates?"],
    };
  }
  if (best === "achievements") {
    const ctf = certifications.filter((c) => /CTF|MESCIA/i.test(c.title));
    return {
      body:
        "Abdul competes hard:\n" +
        ctf.map((c) => `• ${c.title} — ${c.description}`).join("\n") +
        `\n• Drunix Hackathon — built IntentPay, his ML payment-fraud guardian (F1 0.89).`,
      links: [page("scholar"), projectLink(PROJECTS.find((p) => p.id === "intentpay")!)],
      followUps: ["How many certificates does he have?", "Tell me about IntentPay"],
    };
  }
  if (best === "projects")
    return {
      body:
        `Abdul has built ${PROJECTS.length} projects featured on this site, grouped by filter:\n` +
        PROJECT_CATEGORIES.map((c) => {
          const inCat = PROJECTS.filter((p) => p.category === c.slug);
          return `• ${c.label} (${inCat.length}): ${inCat.map((p) => p.title.split("—")[0].trim()).join(", ")}`;
        }).join("\n"),
      links: [page("projects"), page("drive")],
      followUps: ["Show me his best projects", "Tell me about IntentPay"],
    };
  if (best === "featured") {
    const feat = getFeaturedProjects();
    return {
      body:
        `If you only look at a few, start here:\n` +
        feat.map((p) => `• ${p.title} — ${p.summary}`).join("\n"),
      links: feat.slice(0, 4).map(projectLink),
      followUps: ["Tell me about IntentPay", "Show me his cybersecurity projects"],
    };
  }
  if (best === "resume")
    return {
      body: "Abdul's résumé covers his education at Shiv Nadar University Chennai, CERT-In disclosure work, e-Sevai IT support, CTF achievements, skills and selected projects. The page below has it all — or grab the PDF directly.",
      links: [page("resume"), { title: "Download résumé (PDF)", path: "/resume.pdf" }],
      followUps: ["What are his skills?", "What is his work experience?"],
    };
  if (best === "languages")
    return {
      body: "Abdul speaks Tamil natively, plus English, Hindi and Arabic — handy when your fraud detector needs to warn people in more than one language, which is exactly what IntentPay does (Tamil & English).",
      links: [page("wiki"), projectLink(PROJECTS.find((p) => p.id === "intentpay")!)],
      followUps: ["Tell me about IntentPay", "Who is Abdul?"],
    };
  if (best === "contact")
    return {
      body: `The best ways to reach Abdul:\n• Email — ${profile.email}\n• Phone / WhatsApp — ${profile.phone}\n• LinkedIn — linkedin.com/in/abdul-rahuman-m-a2b7b338a\n• GitHub — github.com/Abdulsf26`,
      links: [
        { title: "Email Abdul", path: "mailto:" + profile.email },
        { title: "LinkedIn", path: profile.linkedin },
        { title: "GitHub", path: profile.github },
      ],
      followUps: ["Is he open to internships?", "Who is Abdul?"],
    };
  if (best === "site")
    return {
      body: "This portfolio is Abdul's own — rebuilt from his previous site and résumé, and powered by the open-source shukurov.me template (React, TypeScript, Vite). Everything you see, including my knowledge, comes from this site's data: no external AI is involved.",
      links: [
        { title: "Template source", path: "https://github.com/jasurshukurov/shukurov.me-portfolio" },
        page("wiki"),
      ],
      followUps: ["Who is Abdul?", "How many projects has he built?"],
    };

  // Fallbacks: project search, then app finder, then a humble shrug.
  const core = q
    .replace(/\b(tell|me|please|show|find|how|the|what|which|are|is|does|did|works?|use|uses|made|abdul|rahuman|his|can|i|do|you|there|your|s|about|any|have|give|an|a|apps?|with|built|using|on|support|that|of|list|recent|latest)\b/g, " ")
    .trim();
  const results = core ? searchProjects(core, "all").slice(0, 3) : [];
  if (results.length === 1) return projectAnswer(results[0]);
  if (results.length > 1)
    return {
      body: "A few projects match that:\n" + results.map((p) => `• ${p.title} — ${p.summary}`).join("\n"),
      links: results.map(projectLink),
      followUps: ["Show me all his projects"],
    };
  const app = findApp(q);
  if (app)
    return {
      body: "That lives in the “" + directory[app].label + "” section of this portfolio.",
      links: [page(app)],
      followUps: ["Who is Abdul?", "Show me his projects"],
    };
  return {
    body: "I only know what's on this website — try a project name (like IntentPay or HKS), a technology (like Python or React), or ask about his skills, education, certificates, or contact details.",
    links: [page("projects")],
    followUps: ["Who is Abdul?", "What are his skills?", "How can I contact him?"],
  };
}
