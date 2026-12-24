import { expect, test } from "vitest";
import { PROJECTS, PROJECT_CATEGORIES, getFeaturedProjects } from "./data/projects";
import { searchProjects, suggestProjects } from "./search";

const ids = (query: string, category = "all") => searchProjects(query, category).map((project) => project.id);

test("keeps the default order and respects every category", () => {
  expect(searchProjects("   ", "all")).toEqual(PROJECTS);
  for (const { slug } of PROJECT_CATEGORIES) {
    expect(searchProjects("", slug)).toEqual(PROJECTS.filter((p) => p.category === slug));
  }
  expect(ids("React", "web")).toEqual(["hks-health", "ramadan-food-app", "portfolio-showcase"]);
  expect(ids("React", "data")).toEqual([]);
  expect(ids("AI / ML", "ai")).toEqual(["notary", "intentpay"]);
});

test("matches full titles, slugs, categories and technology tags", () => {
  for (const project of PROJECTS) {
    for (const term of [project.title, project.id, project.category, ...project.techStack]) {
      expect(ids(term)).toContain(project.id);
    }
    expect(ids(project.title)[0]).toBe(project.id);
  }
});

test("combines terms in any order and ranks titles above other mentions", () => {
  expect(ids("React healthcare")).toEqual(["hks-health"]);
  expect(ids("show me projects built with Python and Django")).toEqual(["django-ecommerce"]);
  expect(ids("data dashboards")[0]).toBe("data-dashboards");
  expect(ids("Java")).not.toContain("nss-attendance");
});

test("understands aliases, punctuation and partial terms", () => {
  expect(ids("HUID")[0]).toBe("hks-health");
  expect(ids("Ramadan food")).toEqual(["ramadan-food-app"]);
  expect(ids("ESP32 farming")).toEqual(["agricultural-automation"]);
  expect(ids("pentest")[0]).toBe("hks-vault");
  expect(ids("dashboar")[0]).toBe("data-dashboards");
  expect(ids("healthc")[0]).toBe("hks-health");
});

test("recovers from a single edit without guessing unrelated queries", () => {
  expect(ids("ramadn")).toEqual(["ramadan-food-app"]);
  expect(ids("xyz")).toEqual([]);
  expect(ids("unrelated query")).toEqual([]);
});

test("suggestions are featured when empty, then reflect the top four hits", () => {
  expect(suggestProjects(" ")).toEqual(getFeaturedProjects().slice(0, 4));
  expect(suggestProjects("python")).toEqual(searchProjects("python", "all").slice(0, 4));
  expect(suggestProjects("unknown")).toEqual([]);
});

test("connects published apps to their aliases and live sites", () => {
  expect(ids("HKS")[0]).toBe("hks-health");
  expect(ids("healthcare")[0]).toBe("hks-health");
  for (const query of ["Ramadan", "Sahar Iftar", "SSN Muslims"]) {
    expect(ids(query)[0]).toBe("ramadan-food-app");
  }
  expect(searchProjects("HUID", "all")[0].website).toBe("https://health-care-system-teal.vercel.app/");
});
