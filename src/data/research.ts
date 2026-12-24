// Certificates & achievements, shown on the Certificates page (/scholar).
// Retrieved from abdulhks.devs.dev/certifications and /blog.
// TODO(Abdul): add new certificates here — id, title, issuer, date (ISO),
// topic and a one-line description. Paper/Citation names below are kept as
// compatibility aliases for older imports (scripts, search helpers).
import { profile } from "../directory";

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  date: string;
  topic: string;
  description: string;
  certificateUrl?: string;
  originalUrl?: string;
  websiteUrl?: string;
  videoUrl?: string;
  docUrl?: string;
  photos?: string[];
}

export const certifications: Certification[] = [
  {
    id: "nologin-critical-disclosure",
    certificateUrl: "/certificates/CERTIFICATE_18.webp",
    websiteUrl: "https://nologin.in",
    title: "Critical Vulnerability Disclosure — nologin.in",
    issuer: "nologin.in",
    date: "2026-12-11",
    topic: "Cybersecurity",
    description:
      "Responsibly disclosed a critical, publicly exposed Firebase database at nologin.in that allowed unauthenticated access to password-protected files, premium features without payment, and a mass dump of all data. The founder fixed it within days of the report, patched related bugs, and thanked him for letting them know.",
  },
  {
    id: "eri-tn-gov-critical-disclosure",
    certificateUrl: "/certificates/CERTIFICATE_19.webp",
    docUrl: "/vuln/eri-tn-gov-disclosure-record.pdf",
    videoUrl: "https://drive.google.com/file/d/16yx4wdbKDrIdviwQTtaNL300U-Nh0PzP/view",
    websiteUrl: "https://eri.tn.gov.in",
    title: "Critical Vulnerability Disclosure — eri.tn.gov.in (CVSS 9.1)",
    issuer: "CERT-In",
    date: "2026-11-23",
    topic: "Cybersecurity",
    description:
      "Responsibly reported a CVSS 9.1 critical vulnerability in eri.tn.gov.in to CERT-In (Ref CERTIn-18728426): unauthenticated exposure of roughly 370 application records, source-map leakage revealing the full source code, unverified email registration, and the ability to create applications with pre-approved status and ready NOC certificates. CERT-In registered the incident and engaged the concerned authority. Includes a PoC video.",
  },
  {
    id: "dge-tn-gov-critical-disclosure",
    certificateUrl: "/certificates/CERTIFICATE_20.webp",
    docUrl: "/vuln/dge-tn-gov-disclosure-record.pdf",
    videoUrl: "https://drive.google.com/file/d/1P8_1moOGFlg792k_Q3-wtAGHWeMq6pO-/view",
    websiteUrl: "https://www.dge.tn.gov.in",
    title: "Critical Vulnerability Disclosure — dge.tn.gov.in (CVSS 9.8)",
    issuer: "dge.tn.gov.in",
    date: "2026-11-25",
    topic: "Cybersecurity",
    description:
      "Responsibly reported a CVSS 9.8 critical vulnerability in dge.tn.gov.in (Directorate of Government Examinations, Tamil Nadu) on 25 Nov 2026: a misconfigured AWS S3 bucket allowing unauthenticated listing, download, upload and deletion of objects, exposing sensitive student data including marksheets (CWE-200/284/732). Includes a PoC video and disclosure document.",
  },
  {
    id: "shingeki-ctf-2026",
    certificateUrl: "/certificates/CERTIFICATE_16.webp",
    title: "Shingeki CTF 2026 — Winner",
    issuer: "Faseel Community",
    date: "2026-11-12",
    topic: "Achievement",
    description:
      "Placed 1st at SHINGEKI CTF 2026 with 2,950 of 3,550 points, topping the scoreboard ahead of SENTINELSPRIME (2,200).",
  },
  {
    id: "l3m0n-ctf",
    certificateUrl: "/certificates/CERTIFICATE_15.webp",
    originalUrl: "https://verify.l3m0nctf.xyz/L3M0N26-PAR-BTFZT",
    title: "L3m0n CTF 2026 Qualifiers — 66th of 546",
    issuer: "Amrita Vishwa Vidyapeetham, Coimbatore",
    date: "2026-11-28",
    topic: "Achievement",
    description:
      "Captain of studio 1H4LA: scored 6,711 TRP solving 65 programmes to place 66th of 546 in the L3m0n CTF 2026 Qualifiers (28 Nov 2026), earning a Grand Finale shortlist. Certificate L3M0N26-PAR-BTFZT.",
  },
  {
    id: "l3m0n-ctf-finals",
    certificateUrl: "/certificates/CERTIFICATE_17.webp",
    title: "L3m0n CTF 2026 Finals — 25th Place",
    issuer: "Amrita Vishwa Vidyapeetham, Coimbatore",
    date: "2026-12-12",
    topic: "Achievement",
    description:
      "Placed 25th in the L3m0n CTF 2026 Grand Finale at Amrita Vishwa Vidyapeetham, Coimbatore (12 Dec 2026) with 3,347 points on the CTFtime scoreboard, ranking among the top 8 individual scorers.",
    photos: [
      "/l3m0n-finals/01.webp",
      "/l3m0n-finals/02.webp",
      "/l3m0n-finals/03.webp",
      "/l3m0n-finals/04.webp",
      "/l3m0n-finals/05.webp",
      "/l3m0n-finals/06.webp",
      "/l3m0n-finals/07.webp",
      "/l3m0n-finals/08.webp",
      "/l3m0n-finals/09.webp",
    ],
  },
  {
    id: "best-student-award",
    certificateUrl: "/certificates/CERTIFICATE_13.webp",
    originalUrl: "https://abdulhks.devs.dev/certificates/CERTIFICATE_13.webp",
    title: "Best Student Award 2022–2023 (X Std)",
    issuer: "Nisha Matric Hr. Sec. School",
    date: "2023-02-23",
    topic: "Achievement",
    description: "Honored with the Best Student Award at school in 10th standard (471/500 in SSLC).",
  },
  {
    id: "mescia-2k26",
    certificateUrl: "/certificates/CERTIFICATE_5.webp",
    originalUrl: "https://abdulhks.devs.dev/certificates/CERTIFICATE_5.webp",
    title: "MESCIA 2K26 Project Pitch",
    issuer: "Kongu Engineering College",
    date: "2026-02-27",
    topic: "Achievement",
    description: "Ranked in the Top 10 at the MESCIA event, pitching the HKS app.",
  },
  {
    id: "adf-bootcamp",
    certificateUrl: "/certificates/CERTIFICATE_1.webp",
    originalUrl: "https://abdulhks.devs.dev/certificates/CERTIFICATE_1.webp",
    title: "ADF Bootcamp",
    issuer: "Vaanii Technologies LLC",
    date: "2026-02-18",
    topic: "Bootcamp",
    description: "Completed the ADF Bootcamp run by Vaanii Technologies LLC.",
  },
  {
    id: "ai-agents-intensive",
    certificateUrl: "/certificates/CERTIFICATE_2.webp",
    originalUrl: "https://abdulhks.devs.dev/certificates/CERTIFICATE_2.webp",
    title: "5-Day AI Agents Intensive Course",
    issuer: "Kaggle & Google",
    date: "2025-12-18",
    topic: "AI Agents",
    description: "Completed Kaggle and Google's 5-day intensive course on AI agents.",
  },
  {
    id: "ai-tools-workshop",
    certificateUrl: "/certificates/CERTIFICATE_3.webp",
    originalUrl: "https://abdulhks.devs.dev/certificates/CERTIFICATE_3.webp",
    title: "AI Tools Workshop",
    issuer: "be10x",
    date: "2026-02-08",
    topic: "AI Tools",
    description: "Attended the be10x AI Tools Workshop.",
  },
  {
    id: "aws-workshop-hackerz",
    certificateUrl: "/certificates/CERTIFICATE_4.webp",
    originalUrl: "https://abdulhks.devs.dev/certificates/CERTIFICATE_4.webp",
    title: "AWS Workshop (Hackerz)",
    issuer: "Chennai Institute of Technology",
    date: "2026-02-09",
    topic: "Cloud & AWS",
    description:
      "Attended the Hackerz Hackathon and AWS Workshop at Chennai Institute of Technology.",
  },
  {
    id: "gemini-academy-2025",
    certificateUrl: "/certificates/CERTIFICATE_6.webp",
    originalUrl: "https://abdulhks.devs.dev/certificates/CERTIFICATE_6.webp",
    title: "Gemini Academy 2025",
    issuer: "Google & upEducators",
    date: "2026-03-07",
    topic: "AI",
    description: "Completed Gemini Academy 2025 with Google and upEducators.",
  },
  {
    id: "wifi-pentesting-101",
    certificateUrl: "/certificates/CERTIFICATE_7.webp",
    originalUrl: "https://abdulhks.devs.dev/certificates/CERTIFICATE_7.webp",
    title: "Certified Wi-Fi Pentesting 101",
    issuer: "CAPPRICIOSEC University",
    date: "2026-03-11",
    topic: "Cybersecurity",
    description: "Certified in Wi-Fi pentesting fundamentals — attack and defense on wireless networks.",
  },
  {
    id: "video-editing-webinar",
    certificateUrl: "/certificates/CERTIFICATE_8.webp",
    originalUrl: "https://abdulhks.devs.dev/certificates/CERTIFICATE_8.webp",
    title: "Video Editing Webinar",
    issuer: "Brand Monk Academy & NSDC",
    date: "2026-03-26",
    topic: "Media",
    description: "Attended the video editing webinar by Brand Monk Academy and NSDC.",
  },
  {
    id: "cybersecurity-webinar",
    certificateUrl: "/certificates/CERTIFICATE_9.webp",
    originalUrl: "https://abdulhks.devs.dev/certificates/CERTIFICATE_9.webp",
    title: "Cybersecurity Webinar",
    issuer: "Center for Innovation and Software Learning",
    date: "2026-03-29",
    topic: "Cybersecurity",
    description: "Attended the cybersecurity webinar hosted by the Center for Innovation and Software Learning.",
  },
  {
    id: "git-github-bootcamp",
    certificateUrl: "/certificates/CERTIFICATE_10.webp",
    originalUrl: "https://abdulhks.devs.dev/certificates/CERTIFICATE_10.webp",
    title: "Git & GitHub Bootcamp",
    issuer: "LetsUpgrade",
    date: "2026-04-03",
    topic: "Developer Tools",
    description: "Completed the LetsUpgrade Git & GitHub Bootcamp.",
  },
  {
    id: "leo-kids-family",
    certificateUrl: "/certificates/CERTIFICATE_11.webp",
    originalUrl: "https://abdulhks.devs.dev/certificates/CERTIFICATE_11.webp",
    title: "LEO Kids and Family Program",
    issuer: "Google & upEducators",
    date: "2026-04-09",
    topic: "Program",
    description: "Participated in the LEO Kids and Family Program with Google and upEducators.",
  },
  {
    id: "pe-reverse-engineering",
    certificateUrl: "/certificates/CERTIFICATE_12.webp",
    originalUrl: "https://abdulhks.devs.dev/certificates/CERTIFICATE_12.webp",
    title: "Cybersecurity Workshop — PE Format & Reverse Engineering",
    issuer: "GAMKERS",
    date: "2026-04-25",
    topic: "Cybersecurity",
    description: "Attended GAMKERS' hands-on workshop on the PE format and reverse engineering.",
  },
  {
    id: "nptel-ethics-in-engineering",
    certificateUrl: "/certificates/CERTIFICATE_14.webp",
    originalUrl: "https://beta.nptel.ac.in/verify/NOC-D1WH-Z9WY-E973W",
    title: "NPTEL Elite + Gold — Ethics in Engineering Practice",
    issuer: "NPTEL, IIT Kharagpur",
    date: "2026-11-05",
    topic: "Engineering Ethics",
    description:
      "Earned the NPTEL Elite + Gold certification in Ethics in Engineering Practice (Aug–Oct 2026, 8-week course) with a consolidated score of 99% — Online Assignments 24.58/25 and Proctored Exam 73.5/75 — and Topper recognition among 7,715 registered candidates. Roll No: NPTEL26MG158S368000455.",
  },
  {
    id: "cyber-security-cappricio",
    certificateUrl: "/certificates/CERTIFICATE_21.webp",
    websiteUrl: "https://university.cappriciosec.com/cyber-security-course-in-hosur/index.html",
    title: "Cyber Security — Cappricio Securities",
    issuer: "Cappricio Securities",
    date: "2026-04-01",
    topic: "Cybersecurity",
    description:
      "42 hours of training covering Linux, Python scripting, web and API security, wireless networks, and IoT devices.",
  },
  {
    id: "cwp-web-developer",
    certificateUrl: "/certificates/CERTIFICATE_22.webp",
    websiteUrl: "https://learnifytraining.com/events/certified-web-professional-web-developer-cwp-training-course/",
    title: "Certified Web Professional – Web Developer (CWP)",
    issuer: "HCL GUVI",
    date: "2026-03-01",
    topic: "Web Development",
    description: "Certified Web Professional (Web Developer) credential from HCL GUVI.",
  },
  {
    id: "protocolzero-ctf",
    certificateUrl: "/certificates/CERTIFICATE_23.webp",
    websiteUrl: "https://cystar.iitm.ac.in/protocol-zero-boot-hack-ctf/",
    title: "ProtocolZero CTF Finals — 10th Place",
    issuer: "ProtocolZero CTF",
    date: "2026-01-01",
    topic: "Achievement",
    description: "Placed 10th in the ProtocolZero CTF finals.",
  },
  {
    id: "ctf-100-challenges",
    certificateUrl: "/certificates/CERTIFICATE_24.webp",
    websiteUrl: "https://ctftime.org/",
    title: "100+ CTF Challenges Solved",
    issuer: "Capture The Flag (CTF)",
    date: "2026-01-01",
    topic: "Achievement",
    description:
      "Solved 100+ capture-the-flag challenges covering reverse engineering, cryptography and forensics.",
  },
];

// (Certification type is declared above the list.)

// --- Compatibility aliases for the template's original research API ---
export const papers = certifications.map((c) => ({
  ...c,
  author: c.issuer,
  bibKey: c.id,
}));
export type Paper = (typeof papers)[number];
export const scholarRecord = profile.github;
export const paperUrl = (paper: Paper) => "/scholar#" + paper.bibKey;
export const paperLink = (paper: Paper) => "/scholar#" + paper.bibKey;

export function matchCertifications(query: string) {
  const input = query.trim().toLowerCase();
  if (input.length < 3) return [];
  const words = input.match(/[a-z0-9]+/g) ?? [];
  if (!words.length) return [];
  return certifications.filter((cert) => {
    if (input.includes(cert.id)) return true;
    const terms = (cert.title + " " + cert.topic + " " + cert.issuer + " certificate certification course workshop")
      .toLowerCase()
      .split(/[^a-z0-9]+/);
    return words.every((word) => terms.some((term) => term.startsWith(word)));
  });
}

export const matchPapers = matchCertifications;

export function citation(cert: Certification) {
  return [cert.title + " — " + cert.issuer, cert.date, cert.topic].join("\n");
}
