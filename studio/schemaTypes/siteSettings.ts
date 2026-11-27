import { defineField, defineType } from "sanity";

// Singleton document — only one instance should exist.
// Prevent new creation via the structure config (see sanity.config.ts).
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "siteName",
      title: "Business Name",
      type: "string",
      initialValue: "Klean Image Creative Printing Solutions",
    }),
    defineField({
      name: "tagline",
      title: "Tagline",
      type: "string",
      initialValue: "Creative • Printing • Solutions",
    }),
    defineField({
      name: "phone",
      title: "Phone Number",
      type: "string",
      description: "Displayed in footer and contact page. e.g. +234 808 299 6711",
    }),
    defineField({
      name: "whatsapp",
      title: "WhatsApp Number (E.164 format)",
      type: "string",
      description: "Must start with +234. e.g. +2348082996711",
      initialValue: "+2348082996711",
    }),
    defineField({
      name: "email",
      title: "Email Address",
      type: "string",
    }),
    defineField({
      name: "address",
      title: "Street Address",
      type: "string",
      initialValue: "43, Shipeolu Street, Shomolu, Lagos, Nigeria",
    }),
    defineField({
      name: "hoursWeekday",
      title: "Weekday Hours",
      type: "string",
      initialValue: "Monday – Friday: 8:00 am – 6:00 pm",
    }),
    defineField({
      name: "hoursSaturday",
      title: "Saturday Hours",
      type: "string",
      initialValue: "Saturday: 9:00 am – 4:00 pm",
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram URL",
      type: "url",
    }),
    defineField({
      name: "facebookUrl",
      title: "Facebook URL",
      type: "url",
    }),
    defineField({
      name: "twitterUrl",
      title: "X (Twitter) URL",
      type: "url",
    }),
    defineField({
      name: "googleMapsUrl",
      title: "Google Maps URL",
      type: "url",
      description: "Full Google Maps link to your business",
    }),
    defineField({
      name: "googleMapsEmbed",
      title: "Google Maps Embed URL",
      type: "text",
      rows: 2,
      description: "The src URL from the Google Maps embed code (get it from Google Maps → Share → Embed)",
    }),
    defineField({
      name: "ogImage",
      title: "Default Social Share Image (1200×630)",
      type: "image",
      options: { hotspot: true },
      description: "Shown when the website is shared on WhatsApp, Facebook, Twitter etc.",
    }),
  ],
  preview: {
    select: { title: "siteName" },
    prepare() {
      return { title: "Site Settings" };
    },
  },
});
