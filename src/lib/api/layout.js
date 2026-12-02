import { fetchAPI, REVALIDATE } from "./strapi";

// ── Global layout (Header / Footer single types) ─────────────────────────────
export async function getHeader() {
  return fetchAPI("/api/header", {}, REVALIDATE);
}

export async function getFooter() {
  return fetchAPI("/api/footer", {}, REVALIDATE);
}

// Floating buttons (Floating Action single type). Empty fields are left out,
// so SidebarWidget hides their buttons.
export async function getFloatingAction() {
  const response = await fetchAPI("/api/floating-action", {}, REVALIDATE);
  const data = response?.data ?? {};
  return Object.fromEntries(
    ["applyLink", "whatsappNumber", "phoneNumber", "virtualTourLink"]
      .map((key) => [key, data[key]?.trim()])
      .filter(([, value]) => value),
  );
}
