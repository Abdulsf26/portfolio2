// Work experience, shown on the Résumé page. From Abdul's résumé (Dec 2026).
export const experience = [
  {
    employer: "Independent Security Researcher",
    title: "Responsible Disclosure · CERT-In",
    dates: "2026",
    detail:
      "Reported two vulnerabilities on government websites to the Indian Computer Emergency Response Team (CERT-In), assessing both as critical — including a CVSS 9.1 exposure at eri.tn.gov.in where ~370 application records were publicly accessible and applications could be created with pre-approved status (Ref CERTIn-18728426). Separately reported a CVSS 9.8 misconfigured AWS S3 bucket at dge.tn.gov.in (Directorate of Government Examinations, Tamil Nadu) that allowed unauthenticated listing, upload and deletion of objects, exposing sensitive student marksheets. Documented access-control failures and cloud-storage exposure for the website owners, including evidence, impact assessment and recommended fixes in each report. Also responsibly disclosed a critical publicly exposed Firebase database at nologin.in — unauthenticated access to password-protected files, premium features and a bulk data dump — which the founder fixed within days, patching related bugs and thanking him for the report.",
  },
  {
    employer: "e-Sevai Centre, Mayiladuthurai",
    title: "IT Support",
    dates: "2025 · 3 months",
    detail:
      "Developed Python tools to automate document scanning and other routine tasks for centre staff. Set up the centre's local network and troubleshot printers, laptops and software applications.",
  },
];

// Education entries, shown on the Résumé page. From Abdul's résumé and the
// previous portfolio (abdulhks.devs.dev/education).
export type Role = {
  employer: string;
  title: string;
  dates: string;
  detail: string;
  attachment?: { image: string; pdf: string; caption: string };
};

export const roles: Role[] = [
  {
    employer: "Shiv Nadar University Chennai",
    title: "B.Tech, Artificial Intelligence and Data Science",
    dates: "2025 – 2029 (Expected) · Chennai, Tamil Nadu",
    detail:
      "Specializing in cybersecurity, penetration testing and data analytics alongside the AI & DS degree.",
  },
  {
    employer: "Good Luck Matric Hr. Sec. School",
    title: "Higher Secondary Certificate (Class XII) — 589/600 (98.17%)",
    dates: "2025 · Tamil Nadu State Board",
    detail:
      "Srikandapuram, Mayiladuthurai district. Engineering admission score 198.5/200. Scored 100/100 in Mathematics in Classes X, XI and XII, and secured district first rank in the Math–Biology group.",
    attachment: {
      image: "/newsletter/page-5-12th-result.webp",
      pdf: "/newsletter/good-luck-newsletter-may-2025.pdf",
      caption:
        "As featured in the school newsletter (May Edition 2025), page 5 — the 2024–25 State Board Class 12 result. Tap the page to open the full newsletter PDF.",
    },
  },
  {
    employer: "Nisha Matric Hr. Sec. School",
    title: "Secondary School Certificate (Class X) — 471/500",
    dates: "2023 · Tamil Nadu State Board",
    detail: "Therizhandur, Mayiladuthurai district. 100/100 in Mathematics in Class X. Awarded the Best Student Award for 2022–2023.",
  },
];
