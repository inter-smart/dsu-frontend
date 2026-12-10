import { fetchAPI, REVALIDATE } from "./strapi";

// ── Home Page ─────────────────────────────────────────────────────────────────
export async function getHomePage() {
  return fetchAPI("/api/home-page", {}, REVALIDATE);
}

// ── Navigation ────────────────────────────────────────────────────────────────
export async function getNavigation() {
  return fetchAPI("/api/navigation", {});
}

// ── Contact Page ──────────────────────────────────────────────────────────────
export async function getContactPage() {
  return fetchAPI("/api/contact-page");
}

// ── NVIDIA / AI CoE Page ──────────────────────────────────────────────────────
export async function getNvidiaPage() {
  return fetchAPI("/api/nvidia-page");
}

// ── AI First Page ─────────────────────────────────────────────────────────────
export async function getAiFirstPage() {
  return fetchAPI("/api/ai-first-page");
}
