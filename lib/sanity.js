import { createClient } from "@sanity/client";
let client = null;
try {
  if (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID)
    client = createClient({
      projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
      apiVersion: "2024-01-01",
      useCdn: true,
      timeout: 5000,
    });
} catch {
  /* Invalid optional configuration uses local content. */
}
export const sanityClient = client;
export const sanityConfigured = Boolean(client);
