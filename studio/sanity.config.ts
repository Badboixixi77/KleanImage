import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemaTypes";

export default defineConfig({
  name: "klean-image",
  title: "Klean Image CMS",

  projectId: "j501fwtj",
  dataset: "production",

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Content")
          .items([
            // Site Settings — singleton (only one document)
            S.listItem()
              .title("⚙️ Site Settings")
              .id("siteSettings")
              .child(
                S.document()
                  .schemaType("siteSettings")
                  .documentId("siteSettings")
              ),

            S.divider(),

            // Services
            S.listItem()
              .title("🖨 Services")
              .schemaType("service")
              .child(S.documentTypeList("service").title("All Services")),

            // Gallery
            S.listItem()
              .title("🖼 Gallery")
              .schemaType("galleryItem")
              .child(
                S.documentTypeList("galleryItem").title("Gallery Items")
              ),

            // Testimonials
            S.listItem()
              .title("⭐ Testimonials")
              .schemaType("testimonial")
              .child(
                S.documentTypeList("testimonial").title("Testimonials")
              ),

            // FAQs
            S.listItem()
              .title("❓ FAQs")
              .schemaType("faq")
              .child(S.documentTypeList("faq").title("FAQs")),
          ]),
    }),

    // Vision tool — lets developers test GROQ queries (hidden from owner)
    visionTool(),
  ],

  schema: {
    types: schemaTypes,
  },
});
