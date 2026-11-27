import { defineField, defineType } from "sanity";

export const service = defineType({
  name: "service",
  title: "Service",
  type: "document",
  fields: [
    defineField({
      name: "name",
      title: "Service Name",
      type: "string",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "slug",
      title: "URL Slug",
      type: "slug",
      options: { source: "name", maxLength: 96 },
      validation: (R) => R.required(),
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
      name: "shortDescription",
      title: "Short Description (shown on cards)",
      type: "string",
      description: "One sentence — shown on the services grid card",
      validation: (R) => R.max(120),
    }),
    defineField({
      name: "description",
      title: "Full Description",
      type: "array",
      of: [{ type: "block" }],
      description: "Shown on the individual service page",
    }),
    defineField({
      name: "thumbnail",
      title: "Thumbnail Image",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Describe the image for screen readers",
        }),
      ],
    }),
    defineField({
      name: "gallery",
      title: "Service Gallery",
      type: "array",
      of: [
        {
          type: "image",
          options: { hotspot: true },
          fields: [
            defineField({
              name: "alt",
              title: "Alt text",
              type: "string",
            }),
          ],
        },
      ],
    }),
    defineField({
      name: "sizes",
      title: "Available Sizes",
      type: "array",
      of: [{ type: "string" }],
      description: "e.g. A4, A5, 3.5×2 inches, Custom",
    }),
    defineField({
      name: "paperOptions",
      title: "Paper / Material Options",
      type: "array",
      of: [{ type: "string" }],
      description: "e.g. 350gsm Art Card, 80gsm Bond",
    }),
    defineField({
      name: "finishOptions",
      title: "Finish Options",
      type: "array",
      of: [{ type: "string" }],
      description: "e.g. Matt Lamination, Gloss, Spot UV",
    }),
    defineField({
      name: "startingPrice",
      title: "Starting Price (₦)",
      type: "number",
      description: "Leave blank to show 'Request Quote' instead of a price",
    }),
    defineField({
      name: "turnaround",
      title: "Typical Turnaround Time",
      type: "string",
      description: "e.g. 2–3 business days",
    }),
    defineField({
      name: "moq",
      title: "Minimum Order Quantity",
      type: "number",
      description: "Minimum number of items per order",
    }),
    defineField({
      name: "isActive",
      title: "Active (show on website)",
      type: "boolean",
      initialValue: true,
    }),
    defineField({
      name: "sortOrder",
      title: "Display Order",
      type: "number",
      description: "Lower numbers appear first. Use 10, 20, 30... to leave gaps",
    }),
    defineField({
      name: "seoTitle",
      title: "SEO Title",
      type: "string",
      description: "Leave blank to use the service name",
    }),
    defineField({
      name: "seoDescription",
      title: "SEO Meta Description",
      type: "text",
      rows: 3,
      validation: (R) => R.max(160),
    }),
  ],
  preview: {
    select: {
      title: "name",
      subtitle: "category",
      media: "thumbnail",
    },
  },
  orderings: [
    {
      title: "Display Order",
      name: "sortOrderAsc",
      by: [{ field: "sortOrder", direction: "asc" }],
    },
    {
      title: "Name A–Z",
      name: "nameAsc",
      by: [{ field: "name", direction: "asc" }],
    },
  ],
});
