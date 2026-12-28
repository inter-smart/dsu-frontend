import { fetchAPI, slugPath, NO_STORE, REVALIDATE } from "./strapi";

// News & Event entries by list: "Alumni", "Community Activities", or the virtual "Announcement"
// (a "News and Events" entry whose eventDate is today or later; once it passes it is plain news)
export async function getNewsEventsByType(type, params = {}, options) {
  return fetchAPI("/api/news-events", { type, ...params }, options);
}

// ── News & Events ─────────────────────────────────────────────────────────────
// Listing page (single type): { seo, hero, newsEvents: { title, newsEvents: [...] } }
export async function getNewsEventsPage() {
  return fetchAPI("/api/news-and-event");
}

// News cards: [{ id, slug, path, title, date, year, link }]
export async function getNewsEvents() {
  return fetchAPI("/api/news-events", {}, REVALIDATE);
}

// Home page slider: only the newest cards. The full list is hundreds of entries and each one becomes a slide.
export async function getHomeNewsEvents(limit = 12) {
  const res = await fetchAPI("/api/news-events", { page: 1, pageSize: limit }, REVALIDATE);
  return res?.data || [];
}

// Paged news cards ("Load More"): { data: [card], pagination: { page, pageSize, pageCount, total } }
// Optional `category` / `school` slugs and title `search` text filter on the server.
export async function getNewsEventsPaged(page, pageSize = 6, { category, school, search } = {}) {
  return fetchAPI(
    "/api/news-events",
    { page, pageSize, ...(category && { category }), ...(school && { school }), ...(search && { search }) },
    NO_STORE
  );
}

// Detail page: { seo, hero, newsEventsDetail }
export async function getNewsEventBySlug(slug) {
  return fetchAPI(slugPath("/api/news-events", slug));
}

// ── Community Activities ──────────────────────────────────────────────────────
// Page (single type): { seo, hero, activities: { title, description, items: [...] }, getInvolved }
// `items` are the News & Events entries with type "Community Activities"
export async function getCommunityActivitiesPage() {
  return fetchAPI("/api/community-activities-page");
}

// Items: [{ id, documentId, slug, date, title, description, link, image, defaultOpen }]
export async function getCommunityActivities() {
  return getNewsEventsByType("Community Activities");
}

// Detail page: { seo, hero, newsEventsDetail } (same endpoint as News & Events)
export const getCommunityActivityBySlug = getNewsEventBySlug;

// ── Announcements ─────────────────────────────────────────────────────────────
// Listing page (single type): { seo, hero, announcement: { title, announcements: [...], pagination } }
export async function getAnnouncementsPage() {
  return fetchAPI("/api/announcements-page");
}

// Announcement cards: [{ id, slug, title, description, announcement_image, link, ... }]
export async function getAnnouncements() {
  return getNewsEventsByType("Announcement", {}, REVALIDATE);
}

// Paged announcement cards ("Load More"): { data: [card], pagination: { page, pageSize, pageCount, total } }
export async function getAnnouncementsPaged(page, pageSize = 4) {
  return getNewsEventsByType("Announcement", { page, pageSize }, NO_STORE);
}

// Detail page: { seo, hero, newsEventsDetail } (same endpoint as News & Events)
export const getAnnouncementBySlug = getNewsEventBySlug;
