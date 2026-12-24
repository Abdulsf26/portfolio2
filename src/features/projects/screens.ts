// Import URLs only. The full images are fetched when someone views a frame.
// Every frame is a REAL image: live-site screenshots, screenshots stored in
// Abdul's GitHub repos, report/dashboard exports from those repos, or captures
// of the apps run locally (Django store, Notary console, HKS demo page,
// HKS_67 extension popup). Keep IDs in sync with src/data/projects.ts.
const media = import.meta.glob<string>(["../../images/*.webp", "../../images/preview/*.webp"], {
  eager: true,
  query: "?url&no-inline",
  import: "default",
});

export interface Screen {
  src: string;
  preview: string;
  width: number;
  height: number;
  caption: string;
  source?: string;
}

function frame(name: string, width: number, height: number, caption: string, source?: string): Screen {
  return {
    src: media["../../images/" + name + ".webp"],
    preview: media["../../images/preview/" + name + ".webp"],
    width,
    height,
    caption,
    source,
  };
}

export const screens: Record<string, Screen[]> = {
  "hks-health": [
    frame("hks-home", 1280, 800, "HKS sign-in — pick a role: Patient, Doctor, Nurse or Medical Staff", "Live demo"),
    frame("hks-patient", 1280, 800, "Patient portal — health records and appointments in demo mode", "Live demo"),
    frame("hks-doctor", 1280, 800, "Doctor portal — patient queue and clinical overview", "Live demo"),
    frame("hks-nurse", 1280, 800, "Nurse portal — ward tasks and patient monitoring", "Live demo"),
    frame("hks-medical", 1280, 800, "Medical staff portal — pharmacy and inventory side of care", "Live demo"),
    frame("hks-mobile", 390, 844, "HKS on mobile — role-based portals, with demo mode built in"),
  ],
  "ramadan-food-app": [
    frame("ramadan-home", 1280, 800, "Ramadan Food Management System — student sign-in for Sahar & Iftar orders"),
    frame("ramadan-mobile", 390, 844, "SSN/SNU Muslims on mobile — Ramadan 2026 sign-in"),
  ],
  "portfolio-showcase": [
    frame("portfolio-home", 1280, 800, "The previous portfolio — Work page with the HKS project list", "Live site"),
    frame("portfolio-about", 1280, 800, "About page — the story behind the dashboards and builds", "Live site"),
    frame("portfolio-skills", 1280, 800, "Skills page — data, development and security toolkit", "Live site"),
    frame("portfolio-education", 1280, 800, "Education page — B.Tech AI & Data Science journey", "Live site"),
    frame("portfolio-certs", 1280, 800, "Certifications page — 19 verified credentials", "Live site"),
    frame("portfolio-blog", 1280, 800, "Blog page — write-ups and research notes", "Live site"),
    frame("portfolio-contact", 1280, 800, "Contact page — reach Abdul directly", "Live site"),
    frame("portfolio-mobile", 390, 844, "Abdul Rahuman — data scientist, full-stack developer & cybersecurity"),
  ],
  "data-dashboards": [
    frame("data-netflix", 1438, 858, "Netflix dashboard — 6,234 cleaned titles with country & rating views", "Dashboard export"),
    frame("data-kohli", 1600, 913, "Virat Kohli dashboard — runs by opponent and year across 516 matches", "Dashboard export"),
    frame("data-uber-cover", 1191, 1684, "Uber dashboard study — lab assignment cover, built in Power BI", "Dashboard export"),
    frame("data-uber-overview", 1190, 538, "Uber overview sheet — page-navigator design with drill-through analysis", "Dashboard export"),
  ],
  "agricultural-automation": [
    frame("agri-dashboard", 1600, 762, "HKSEco dashboard — soil moisture, temperature & humidity from the ESP32 rig", "Project report"),
    frame("agri-hardware", 1082, 1280, "The real bench setup — ESP32, sensors, relay and wiring", "Project report"),
    frame("agri-data", 540, 531, "ESP32_DATA log — timestamped sensor readings from the field unit", "Project report"),
    frame("agri-circuit", 978, 803, "Circuit diagram — capacitive soil sensor, DHT22, OLED display & relay pump wiring", "Project report"),
    frame("agri-results", 978, 855, "Results — detection accuracy, response time and field observations", "Project report"),
  ],
  "django-ecommerce": [
    frame("django-home", 1280, 800, "HKS Store home page — bold neo-brutalist storefront, run locally from the repo", "Ran locally"),
    frame("django-products", 1280, 800, "Product catalog — category filters, sorting and real product photography", "Ran locally"),
    frame("django-detail", 1280, 800, "Product detail — Noir Absolu Extrait de Parfum with price and quantity picker", "Ran locally"),
    frame("django-about", 1280, 800, "About page — the store's story section", "Ran locally"),
    frame("django-faq", 1280, 800, "FAQ page — shipping, returns and order support", "Ran locally"),
    frame("django-login", 1280, 800, "Sign-in page — customer accounts with session handling", "Ran locally"),
  ],
  intentpay: [
    frame("intentpay-home", 1600, 1000, "IntentPay payment simulator — demo scenarios built for older adults", "Repo screenshots"),
    frame("intentpay-sendmoney", 1600, 1000, "Send money — amount, payment type and recipient flow", "Repo screenshots"),
    frame("intentpay-safety", 1600, 1000, "Safety check result — fraud/scam risk score with budget impact", "Repo screenshots"),
    frame("intentpay-safetyfeatures", 1600, 1000, "All safety features — PIN lock, risk scan and spending limits", "Repo screenshots"),
    frame("intentpay-dashboard", 1600, 1000, "Money dashboard — spending overview for the simulated customer", "Repo screenshots"),
    frame("intentpay-judge", 1600, 1000, "Judge panel — scenario parameters for evaluating the simulator", "Repo screenshots"),
    frame("intentpay-sos", 1600, 1000, "Emergency protocol — PIN-based distress alert and AI engine", "Repo screenshots"),
    frame("intentpay-scamhelp", 1600, 1000, "Scam help — verify a suspicious payment request before sending", "Repo screenshots"),
    frame("intentpay-scamresult", 1600, 1000, "Scam check result — flagged request with the evidence trail", "Repo screenshots"),
    frame("intentpay-tamil", 1600, 1000, "தமிழ் interface — IntentPay fully in Tamil for local users", "Repo screenshots"),
  ],
  "hks-vault": [
    frame("vault-reveal", 1160, 946, "Reveal a secret — extract the hidden payload from a carrier", "Repo screenshots"),
    frame("vault-hide", 519, 805, "Hide a secret — in a PNG, WAV or text carrier, passphrase optional", "Repo screenshots"),
    frame("vault-split", 1049, 834, "Split for transfer — turn a carrier into verified zip parts", "Repo screenshots"),
  ],
  notary: [
    frame("notary-home", 1280, 800, "Demo console — compile, certify and read back an AI agent's task, live", "Ran locally"),
    frame("notary-run", 1280, 800, "A protected run in flight — execution timeline with read-backs", "Ran locally"),
    frame("notary-guided", 1280, 800, "Guided Run — type a task and the compiler plans every tool call", "Ran locally"),
    frame("notary-playground", 1280, 800, "Compiler Playground — ranked tool surface with a pre-flight cost certificate", "Ran locally"),
    frame("notary-how", 1280, 800, "How Notary works — the one-line thesis and three-part architecture", "Ran locally"),
    frame("notary-receipts", 1280, 800, "Receipts Ledger — hash-chained, tamper-evident proof of every run", "Ran locally"),
  ],
  "hks-program": [
    frame("hks-program-demo", 1280, 800, "Windows Control Center — CPU, memory, network & battery at a glance", "Repo demo page"),
    frame("hks-program-more", 1280, 800, "Quick access and the protected-access security panel", "Repo demo page"),
  ],
  "insta-scraper": [
    frame("insta-popup", 420, 760, "HKS_67 popup — open an Instagram post, then start collecting comments", "Extension UI"),
    frame("insta-popup-settings", 420, 760, "Collection settings — engine, limits, delay and reply threads", "Extension UI"),
    frame("insta-comments", 420, 760, "Comments tab — search, filter and browse collected comment rows", "Extension UI"),
    frame("insta-log", 420, 760, "Log tab — activity, errors and the diagnostic JSON export", "Extension UI"),
  ],
};

export function screenNumber(id: string, value: string | null) {
  const number = Number(value);
  return Number.isInteger(number) && number > 0 && number <= screens[id]?.length ? number - 1 : null;
}
