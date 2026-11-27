/**
 * Seed script — populates Sanity with all 15 services,
 * placeholder testimonials, FAQs, and site settings.
 *
 * Run from studio-kleanimage folder:
 *   npx ts-node --esm seed.ts
 * OR via tsx:
 *   npx tsx seed.ts
 */

import { createClient } from "@sanity/client";

const client = createClient({
  projectId: "j501fwtj",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  token: (globalThis as unknown as Record<string, string | undefined>)["SANITY_TOKEN"] ?? "",
});

const SERVICES = [
  {
    _type: "service",
    _id: "service-business-cards",
    name: "Business Cards",
    slug: { _type: "slug", current: "business-cards" },
    category: "Print",
    shortDescription: "Professional cards that make lasting first impressions.",
    turnaround: "2–3 business days",
    moq: 100,
    isActive: true,
    sortOrder: 10,
    seoDescription: "Professional business card printing in Lagos. Quality 350gsm cards, fast turnaround. Get a free quote from Klean Image today.",
  },
  {
    _type: "service",
    _id: "service-flyers-leaflets",
    name: "Flyers & Leaflets",
    slug: { _type: "slug", current: "flyers-leaflets" },
    category: "Print",
    shortDescription: "Eye-catching flyers for events, promotions, and campaigns.",
    turnaround: "1–2 business days",
    moq: 100,
    isActive: true,
    sortOrder: 20,
  },
  {
    _type: "service",
    _id: "service-banners-flex",
    name: "Banners & Flex",
    slug: { _type: "slug", current: "banners-flex" },
    category: "Large Format",
    shortDescription: "High-impact outdoor and indoor banners for events and promos.",
    turnaround: "1–2 business days",
    moq: 1,
    isActive: true,
    sortOrder: 30,
  },
  {
    _type: "service",
    _id: "service-stickers-labels",
    name: "Stickers & Labels",
    slug: { _type: "slug", current: "stickers-labels" },
    category: "Print",
    shortDescription: "Custom stickers and product labels for any purpose.",
    turnaround: "2–3 business days",
    moq: 50,
    isActive: true,
    sortOrder: 40,
  },
  {
    _type: "service",
    _id: "service-branded-t-shirts",
    name: "Branded T-Shirts",
    slug: { _type: "slug", current: "branded-t-shirts" },
    category: "Branded Merchandise",
    shortDescription: "Custom-printed T-shirts with your logo or design.",
    turnaround: "3–5 business days",
    moq: 10,
    isActive: true,
    sortOrder: 50,
  },
  {
    _type: "service",
    _id: "service-branded-caps",
    name: "Branded Caps",
    slug: { _type: "slug", current: "branded-caps" },
    category: "Branded Merchandise",
    shortDescription: "Embroidered or printed caps with your brand.",
    turnaround: "3–5 business days",
    moq: 10,
    isActive: true,
    sortOrder: 60,
  },
  {
    _type: "service",
    _id: "service-branded-mugs",
    name: "Branded Mugs",
    slug: { _type: "slug", current: "branded-mugs" },
    category: "Branded Merchandise",
    shortDescription: "Custom-printed mugs — perfect for gifts and corporate giveaways.",
    turnaround: "3–5 business days",
    moq: 12,
    isActive: true,
    sortOrder: 70,
  },
  {
    _type: "service",
    _id: "service-calendars",
    name: "Calendars",
    slug: { _type: "slug", current: "calendars" },
    category: "Print",
    shortDescription: "Wall and desk calendars with your brand, photos, or artwork.",
    turnaround: "5–7 business days",
    moq: 20,
    isActive: true,
    sortOrder: 80,
  },
  {
    _type: "service",
    _id: "service-wedding-event-materials",
    name: "Wedding & Event Materials",
    slug: { _type: "slug", current: "wedding-event-materials" },
    category: "Events",
    shortDescription: "Invitations, programmes, table cards, and all your event print needs.",
    turnaround: "3–5 business days",
    moq: 50,
    isActive: true,
    sortOrder: 90,
  },
  {
    _type: "service",
    _id: "service-packaging",
    name: "Packaging",
    slug: { _type: "slug", current: "packaging" },
    category: "Packaging",
    shortDescription: "Custom-printed packaging for products of all sizes.",
    turnaround: "5–7 business days",
    moq: 50,
    isActive: true,
    sortOrder: 100,
  },
  {
    _type: "service",
    _id: "service-id-cards",
    name: "ID Cards",
    slug: { _type: "slug", current: "id-cards" },
    category: "Print",
    shortDescription: "Staff ID cards, student IDs, and event passes.",
    turnaround: "1–2 business days",
    moq: 10,
    isActive: true,
    sortOrder: 110,
  },
  {
    _type: "service",
    _id: "service-brand-design",
    name: "Brand Design",
    slug: { _type: "slug", current: "brand-design" },
    category: "Design Services",
    shortDescription: "Logo design and full brand identity packages.",
    turnaround: "5–7 business days",
    moq: 1,
    isActive: true,
    sortOrder: 120,
  },
  {
    _type: "service",
    _id: "service-box-branding",
    name: "Box Branding",
    slug: { _type: "slug", current: "box-branding" },
    category: "Packaging",
    shortDescription: "Custom-printed packaging boxes that elevate your product.",
    turnaround: "5–7 business days",
    moq: 20,
    isActive: true,
    sortOrder: 130,
  },
  {
    _type: "service",
    _id: "service-amazing-souvenirs",
    name: "Amazing Souvenirs",
    slug: { _type: "slug", current: "amazing-souvenirs" },
    category: "Branded Merchandise",
    shortDescription: "Custom promotional items and branded giveaways.",
    turnaround: "3–5 business days",
    moq: 10,
    isActive: true,
    sortOrder: 140,
  },
  {
    _type: "service",
    _id: "service-business-branding",
    name: "Business Branding",
    slug: { _type: "slug", current: "business-branding" },
    category: "Design Services",
    shortDescription: "Complete corporate identity — stationery, brand kits, and more.",
    turnaround: "5–10 business days",
    moq: 1,
    isActive: true,
    sortOrder: 150,
  },
];

const TESTIMONIALS = [
  {
    _type: "testimonial",
    _id: "testimonial-1",
    reviewerName: "Chukwuemeka Obi",
    reviewerRole: "CEO, Obi Ventures",
    body: "Klean Image printed our event banners overnight and the quality was exceptional. Will definitely be coming back for all our printing needs.",
    rating: 5,
    isActive: true,
  },
  {
    _type: "testimonial",
    _id: "testimonial-2",
    reviewerName: "Adaeze Nwosu",
    reviewerRole: "Event Planner",
    body: "Fast delivery, beautiful prints, and very professional service. They handled our wedding invitations and stationery perfectly.",
    rating: 5,
    isActive: true,
  },
  {
    _type: "testimonial",
    _id: "testimonial-3",
    reviewerName: "Pastor Biodun Adeyemi",
    reviewerRole: "Lead Pastor, Grace Chapel",
    body: "We order our flyers and banners from Klean Image regularly. Always on time, always quality. Highly recommended.",
    rating: 5,
    isActive: true,
  },
];

const FAQS = [
  {
    _type: "faq",
    _id: "faq-1",
    question: "What is your minimum order quantity?",
    answer: [{ _type: "block", _key: "a1", style: "normal", children: [{ _type: "span", _key: "s1", text: "Minimum order quantities vary by product. Business cards start at 100 pieces, banners at 1 piece, and branded merchandise at 10 pieces. Contact us for specific product MOQs.", marks: [] }] }],
    category: "Ordering",
    sortOrder: 10,
    isActive: true,
  },
  {
    _type: "faq",
    _id: "faq-2",
    question: "How long does printing take?",
    answer: [{ _type: "block", _key: "a2", style: "normal", children: [{ _type: "span", _key: "s2", text: "Turnaround times depend on the product. Flyers and banners can be ready in 1–2 business days. Business cards take 2–3 days. Branded merchandise takes 3–5 days. Turnaround starts after artwork approval and payment confirmation.", marks: [] }] }],
    category: "Ordering",
    sortOrder: 20,
    isActive: true,
  },
  {
    _type: "faq",
    _id: "faq-3",
    question: "What file formats do you accept for artwork?",
    answer: [{ _type: "block", _key: "a3", style: "normal", children: [{ _type: "span", _key: "s3", text: "We accept PDF, PNG, JPG, AI (Adobe Illustrator), PSD (Photoshop), CDR (CorelDRAW), and ZIP archives. For best results, provide files at 300 DPI with 3mm bleed. If you don't have artwork, ask about our design service.", marks: [] }] }],
    category: "Files & Artwork",
    sortOrder: 30,
    isActive: true,
  },
  {
    _type: "faq",
    _id: "faq-4",
    question: "Do you offer delivery?",
    answer: [{ _type: "block", _key: "a4", style: "normal", children: [{ _type: "span", _key: "s4", text: "Yes, we offer delivery across Lagos. Delivery fees depend on your location and order size and will be included in your quote. You can also pick up from our shop at 43 Shipeolu Street, Shomolu, Lagos.", marks: [] }] }],
    category: "Delivery",
    sortOrder: 40,
    isActive: true,
  },
  {
    _type: "faq",
    _id: "faq-5",
    question: "How do I get a price quote?",
    answer: [{ _type: "block", _key: "a5", style: "normal", children: [{ _type: "span", _key: "s5", text: "Fill out the quote request form on our website, or send us a message on WhatsApp (+2348082996711). Tell us the product, quantity, size, and your deadline and we'll get back to you quickly.", marks: [] }] }],
    category: "Pricing",
    sortOrder: 50,
    isActive: true,
  },
];

const SITE_SETTINGS = {
  _type: "siteSettings",
  _id: "siteSettings",
  siteName: "Klean Image Creative Printing Solutions",
  tagline: "Creative • Printing • Solutions",
  phone: "", // TODO: owner to provide
  whatsapp: "+2348082996711",
  email: "", // TODO: owner to provide
  address: "43, Shipeolu Street, Shomolu, Lagos, Nigeria",
  hoursWeekday: "Monday – Friday: 8:00 am – 6:00 pm",
  hoursSaturday: "Saturday: 9:00 am – 4:00 pm",
};

async function seed() {
  console.log("🌱 Seeding Sanity dataset: production");

  const docs = [...SERVICES, ...TESTIMONIALS, ...FAQS, SITE_SETTINGS];

  for (const doc of docs) {
    try {
      await client.createOrReplace(doc as Parameters<typeof client.createOrReplace>[0]);
      console.log(`✅ ${doc._type}: ${doc._id}`);
    } catch (err) {
      console.error(`❌ Failed ${doc._id}:`, err);
    }
  }

  console.log("\n✅ Seed complete. Open your Studio to review the content.");
}

seed();
