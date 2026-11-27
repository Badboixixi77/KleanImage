import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({
      name: "reviewerName",
      title: "Customer Name",
      type: "string",
      validation: (R) => R.required(),
    }),
    defineField({
      name: "reviewerRole",
      title: "Role / Company",
      type: "string",
      description: "e.g. CEO, ABC Ventures — or Event Planner",
    }),
    defineField({
      name: "reviewerPhoto",
      title: "Customer Photo (optional)",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
        }),
      ],
    }),
    defineField({
      name: "body",
      title: "Review Text",
      type: "text",
      rows: 4,
      validation: (R) => R.required().min(20),
    }),
    defineField({
      name: "rating",
      title: "Star Rating",
      type: "number",
      options: {
        list: [
          { title: "⭐⭐⭐⭐⭐ 5 stars", value: 5 },
          { title: "⭐⭐⭐⭐ 4 stars", value: 4 },
          { title: "⭐⭐⭐ 3 stars", value: 3 },
        ],
        layout: "dropdown",
      },
      initialValue: 5,
      validation: (R) => R.required().min(1).max(5),
    }),
    defineField({
      name: "isActive",
      title: "Show on website",
      type: "boolean",
      initialValue: true,
    }),
  ],
  preview: {
    select: {
      title: "reviewerName",
      subtitle: "reviewerRole",
      media: "reviewerPhoto",
    },
  },
});
