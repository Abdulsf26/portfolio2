// Produce per-route HTML for static origins that do not rewrite requests to "/".
import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
// Load the TS data modules. Node >= 22.18 imports .ts natively; on older Node
// (e.g. 20) bundle them with rolldown (already a Vite dependency) instead.
const loadData = async () => {
  try {
    const [d, e, r, p] = await Promise.all([
      import("../src/directory.ts"),
      import("../src/data/experience.ts"),
      import("../src/data/research.ts"),
      import("../src/data/projects.ts"),
    ]);
    return { ...d, ...e, ...r, ...p };
  } catch {
    const { rolldown } = await import("rolldown");
    const src = (rel) => new URL(rel, import.meta.url).pathname;
    const entry = await rolldown({
      input: "seo-data",
      plugins: [
        {
          name: "seo-entry",
          resolveId(id) {
            if (id === "seo-data") return "\0seo-data";
          },
          load(id) {
            if (id === "\0seo-data")
              return [
                `export { appPaths, appUrl, directory, profile } from "${src("../src/directory.ts")}";`,
                `export { roles } from "${src("../src/data/experience.ts")}";`,
                `export { papers, paperUrl, scholarRecord } from "${src("../src/data/research.ts")}";`,
                `export { PROJECTS } from "${src("../src/data/projects.ts")}";`,
              ].join("\n");
          },
        },
        {
          name: "stub-assets",
          load(id) {
            if (/\.(webp|png|jpe?g|svg|css|scss)$/.test(id)) return 'export default "";';
          },
        },
      ],
    });
    const { output } = await entry.generate({ format: "esm" });
    const file = new URL("./.seo-data.mjs", import.meta.url);
    await writeFile(file, output[0].code);
    try {
      return await import(file.href);
    } finally {
      await unlink(file).catch(() => {});
    }
  }
};
const { appPaths, appUrl, directory, profile, roles, papers, paperUrl, scholarRecord, PROJECTS } =
  await loadData();

const origin = "https://abdulhks.devs.dev";
const previewCards = {
  projects: ["projects", "Screens from HKS Health, the Ramadan Food App and Abdul’s portfolio."],
  images: ["photos", "Gallery of Abdul’s project screenshots — HKS, Ramadan Food App, portfolio and dashboards."],
  scholar: ["scholar", "Certificate gallery of Abdul Rahuman M — CERT-In disclosures, CTF wins and course certificates."],
  resume: ["resume", "Abdul Rahuman M, B.Tech AI & DS student, and a preview of his one-page résumé."],
};
const descriptions = {
  search:
    "Abdul Rahuman M — Data Scientist & Cybersecurity Researcher, B.Tech AI & DS at Shiv Nadar University Chennai. CERT-In disclosures, CTF wins and 11 portfolio projects.",
  projects:
    "Browse web apps, data dashboards and security experiments by Abdul Rahuman M. Explore screenshots and source code for HKS Health, the Ramadan Food App and more.",
  wiki: "Read about the work behind Abdul Rahuman M’s public projects in Fakipedia, a playful portfolio encyclopedia.",
  mail: "Read messages in the demo inbox or draft an email to Abdul Rahuman M, Data Scientist & Cybersecurity Researcher.",
  drive: "Browse projects by folder and save your favorites in this browser.",
  maps: "Explore Abdul Rahuman M’s journey on an India map — from Tirunelveli to Shiv Nadar University Chennai, with his schools, Street View and photos.",
  resume:
    "Abdul Rahuman M’s education, selected projects, certificates and skills in a printable résumé.",
  scholar:
    "Certificates and achievements of Abdul Rahuman M — 24 credentials including CERT-In vulnerability disclosures (CVSS 9.1 & 9.8), Shingeki CTF 2026 win, L3m0n CTF finals and NPTEL Elite+Gold.",
  images:
    "Explore screenshots and previews from Abdul Rahuman M’s apps, dashboards and experiments.",
  chat: "Ask a local portfolio guide about projects, skills or how to get in touch.",
  stack: "176 technologies mastered by Abdul Rahuman M — Python, React, AWS, cybersecurity tools, AutoCAD, UI/UX engineering and more, grouped by field.",
  lab: "Play with Abdul Rahuman M’s interactive Three.js lab — a spinning chrome knot you can restyle in the browser.",
};

const template = await readFile("build/index.html", "utf8");
const bundles = JSON.parse(await readFile("build/bundles.json", "utf8"));
const modules = {
  drive: "src/Drive.tsx",
  mail: "src/Mail.tsx",
  wiki: "src/Wiki.tsx",
  maps: "src/Maps.tsx",
  images: "src/features/projects/Images.tsx",
  lab: "src/Stage.tsx",
  chat: "src/Extras.tsx",
  resume: "src/features/profile/Resume.tsx",
  scholar: "src/features/profile/Scholar.tsx",
};

// Let the browser fetch the selected app alongside React, leaving all other apps on demand.
function routeAssets(name) {
  const path = modules[name];
  if (!path) return [];
  const bundle = bundles[path];
  if (!bundle?.isDynamicEntry) throw Error("Missing page bundle for " + path);
  const js = [bundle.file, ...(bundle.imports ?? []).map((id) => bundles[id].file)].filter(
    (file) => !template.includes("/" + file),
  );
  return [
    ...js.map((file) => '<link rel="modulepreload" crossorigin href="/' + file + '">'),
    ...(bundle.css ?? []).map((file) => '<link rel="stylesheet" crossorigin href="/' + file + '">'),
  ];
}

const escapeHtml = (text) =>
  text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

// A readable, independent portfolio for browsers with scripting turned off.
function fallback(name) {
  const work =
    name === "resume"
      ? "<h2>Education</h2>" +
        roles
          .map(
            (role) =>
              "<article><h3>" +
              escapeHtml(role.employer) +
              "</h3><strong>" +
              escapeHtml(role.title) +
              "</strong> · " +
              escapeHtml(role.dates) +
              "<p>" +
              escapeHtml(role.detail) +
              "</p></article>",
          )
          .join("")
      : "";
  const research =
    "<h2>Certificates &amp; achievements</h2>" +
    papers
      .map(
        (paper) =>
          '<article id="' +
          paper.bibKey +
          '"><h3><a href="' +
          paperUrl(paper) +
          '">' +
          escapeHtml(paper.title) +
          "</a></h3><p>" +
          escapeHtml(paper.author) +
          " · " +
          paper.id +
          "</p>" +
          (name === "scholar" ? "<p>" + escapeHtml(paper.description) + "</p>" : "") +
          "</article>",
      )
      .join("") +
    '<p><a href="' +
    escapeHtml(scholarRecord) +
    '">More projects on GitHub</a></p>';
  const all = ["projects", "drive", "images", "stack"].includes(name);
  const projects =
    "<h2>" +
    (all ? "Projects" : "Selected projects") +
    "</h2><ul>" +
    PROJECTS.filter((p) => all || p.featured)
      .map(
        (p) =>
          '<li><a href="' +
          profile.github +
          "/" +
          escapeHtml(p.repository) +
          '">' +
          escapeHtml(p.title) +
          "</a> · " +
          escapeHtml(p.summary) +
          (p.website ? ' <a href="' + escapeHtml(p.website) + '">Play online</a>' : "") +
          "</li>",
      )
      .join("") +
    "</ul>";
  return [
    '<noscript><main class="plain-portfolio">',
    "<h1>" + escapeHtml(profile.name) + "</h1><p>" + escapeHtml(profile.title) + "</p>",
    '<p><a href="/resume.pdf">Download résumé (PDF)</a> · <a href="' +
      profile.linkedin +
      '">LinkedIn</a> · <a href="' +
      profile.github +
      '">GitHub</a> · <a href="mailto:' +
      profile.email +
      '">Email</a></p>',
    work,
    name === "scholar" ? research + projects : projects + research,
    '<p><a href="/projects">All projects</a> · <a href="/resume">Résumé</a> · <a href="/scholar">Certificates</a></p>',
    "<p>Enable JavaScript to search, play games and explore the interactive portfolio.</p>",
    "</main></noscript>",
  ].join("\n");
}
const sitemap = [];
const files = { "index.html": "/index.html" };
const entrypoints = [];
for (const [, asset, ext] of template.matchAll(/(?:src|href)="\/(static\/[^"]+\.(css|js))"/g)) {
  files["main." + ext] = "/" + asset;
  entrypoints.push(asset);
}

for (const [path, name] of appPaths) {
  const main = path === appUrl(name);
  const title = name === "search" ? "Abdul Rahuman M | Data Scientist & Cybersecurity Researcher" : directory[name].label + " · " + profile.name;
  const canonical = origin + appUrl(name);
  const card = previewCards[name];
  if (main) sitemap.push(canonical);
  if (!/^\/(?:[a-z]+(?:\/[a-z]+)?)?$/.test(path)) throw Error("Unexpected route " + path);
  const tags = [
    ...routeAssets(name),
    '<link rel="canonical" href="' + canonical + '" />',
    '<meta property="og:url" content="' + canonical + '" />',
    ...(!main ? ['<meta name="robots" content="noindex,follow" />'] : []),
  ];
  const html = template
    .replace(/(<meta property="og:image" content=")[^"]+/, (full, prefix) =>
      card ? prefix + origin + "/preview-" + card[0] + ".png" : full,
    )
    .replace(/(<meta name="twitter:image" content=")[^"]+/, (full, prefix) =>
      card ? prefix + origin + "/preview-" + card[0] + ".png" : full,
    )
    .replace(/(<meta property="og:image:alt" content=")[^"]+/, (full, prefix) =>
      card ? prefix + escapeHtml(card[1]) : full,
    )
    .replace(/<noscript>[\s\S]*?<\/noscript>/, () => fallback(name))
    .replace(/<title>.*?<\/title>/, "<title>" + title + "</title>")
    .replace(/(<meta (?:property="og:title"|name="twitter:title") content=")[^"]+/g, "$1" + title)
    .replace(
      /(<meta (?:name="description"|property="og:description"|name="twitter:description") content=")[^"]+/g,
      "$1" + descriptions[name],
    )
    .replace("</head>", "  " + tags.join("\n    ") + "\n  </head>");
  const dir = path === "/" ? "build" : "build" + path;
  await mkdir(dir, { recursive: true });
  await writeFile(dir + "/index.html", html);
}
await writeFile(
  "build/sitemap.xml",
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemap.map((link) => "  <url><loc>" + link + "</loc><lastmod>2026-12-24</lastmod></url>"),
    "</urlset>",
    "",
  ].join("\n"),
);
await writeFile("build/asset-manifest.json", JSON.stringify({ files, entrypoints }, null, 2) + "\n");
await unlink("build/bundles.json");
