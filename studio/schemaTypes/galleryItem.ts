import { defineField, defineType } from "sanity";

export const galleryItem = defineType({
  name: "galleryItem",
  title: "Gallery Item",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      validation: (R) => R.required(),
      description: "Brief description of the work, e.g. 'Wedding invitation set'",
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: { hotspot: true },
      validation: (R) => R.required(),
      fields: [
        defineField({
          name: "alt",
          title: "Alt text (required for accessibility)",
          type: "string",
          validation: (R) => R.required().error("Alt text is required for accessibility"),
          description: "Describe what is shown in the image",
        }),
      ],
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      options: {
        list: [
          { title: "Print", value: "Print" },
          { title: "Large Format", value: "Large Format" },
          { title: "Branded Merchandise", value: "Branded Merchandise" },
          { title: "Packaging", value: "Packaging" },
          { title: "Design Services", value: "Design Services" },
          { title: "Events", value: "Events" },
        ],
        layout: "dropdown",
      },
      validation: (R) => R.required(),
    }),
    defineField({
      name: "featured",
      title: "Featured on Home page",
      type: "boolean",
      description: "Show in the Featured Work section on the home page",
      initialValue: false,
    }),
    defineField({
      name: "sortOrder",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "category",
      media: "image",
    },
  },
  orderings: [
    {
      title: "Display Order",
      name: "sortOrderAsc",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
  ],
});
