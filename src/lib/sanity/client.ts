import { createClient } from "@sanity/client";

// Project ID is hardcoded as a fallback so the app works
// even before NEXT_PUBLIC_SANITY_PROJECT_ID is set in .env.local
const PROJECT_ID =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "j501fwtj";
const DATASET =
  process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
const API_VERSION =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? "2024-01-01";

/** Browser / edge client — uses CDN, no auth token */
export const sanityClient = createClient({
  projectId: PROJECT_ID,
  dataset: DATASET,
  apiVersion: API_VERSION,
  useCdn: true,
});

/** Server-only client — bypasses CDN, uses write token for mutations */
export const sanityServerClient = createClient({
  projectId: PROJECT_ID,
  dataset: DATASET,
  apiVersion: API_VERSION,
  useCdn: false,
  token: process.env.SANITY_API_TOKEN,
});
