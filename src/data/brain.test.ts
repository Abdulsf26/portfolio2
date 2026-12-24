import { expect, test } from "vitest";
import { answerQuestion } from "./brain";

test("gives his real contact details", () => {
  const email = answerQuestion("What is Abdul's email?");
  expect(email.body).toContain("abdul25110461@snuchennai.edu.in");
  expect(email.links.map((l) => l.path)).toContain("mailto:abdul25110461@snuchennai.edu.in");
  expect(answerQuestion("Where does he live?").body).toContain("Tirunelveli");
  expect(answerQuestion("What's his GitHub?").links.map((l) => l.path)).toContain("https://github.com/Abdulsf26");
});

test("answers skill checks with evidence, and admits gaps", () => {
  const py = answerQuestion("Does he know Python?");
  expect(py.body).toContain("Python");
  expect(py.links.map((l) => l.path)).toContain("/projects?project=django-ecommerce");
  expect(answerQuestion("Does he know Rust?").body).toMatch(/isn't in Abdul's toolkit yet/);
  const skills = answerQuestion("What are his skills?");
  expect(skills.body).toContain("Power BI");
  expect(skills.body).toContain("Kali Linux");
});

test("lists projects by technology and by category", () => {
  const react = answerQuestion("Which projects use React?");
  expect(react.links.map((l) => l.path)).toContain("/projects?project=hks-health");
  const security = answerQuestion("Show me his cybersecurity projects");
  expect(security.body).toContain("HKS Vault");
  expect(security.links.map((l) => l.path)).toContain("/projects?category=security");
});

test("deep-dives a named project and counts its screenshots", () => {
  const intentpay = answerQuestion("Tell me about IntentPay");
  expect(intentpay.body).toContain("Isolation Forest");
  expect(intentpay.links.map((l) => l.path)).toContain("/projects?project=intentpay");
  expect(answerQuestion("How many screenshots does IntentPay have?").body).toContain("10");
});

test("answers résumé questions from the site's own data", () => {
  expect(answerQuestion("How many projects has he built?").body).toContain("11");
  expect(answerQuestion("Where does he study?").body).toContain("Shiv Nadar University");
  expect(answerQuestion("What internship experience does he have?").body).toContain("e-Sevai");
  expect(answerQuestion("How many certificates does he have?").body).toMatch(/\b24\b/);
  expect(answerQuestion("What CTF achievements does he have?").body).toContain("Shingeki");
  expect(answerQuestion("What is his best project?").body).toContain("IntentPay");
});

test("introduces Abdul and stays humble off-topic", () => {
  const who = answerQuestion("Who is Abdul?");
  expect(who.body).toContain("Abdul Rahuman M");
  expect(who.body).toContain("CERT-In");
  expect(answerQuestion("flibbertygibbet zzz").body).toMatch(/only know what's on this website/);
});

test("knows the trending 2026 additions", () => {
  expect(answerQuestion("Does he know AWS?").body).toContain("AWS");
  expect(answerQuestion("Does he know MCP?").body).toMatch(/mcp/i);
  expect(answerQuestion("What languages does he speak?").body).toContain("Arabic");
});
