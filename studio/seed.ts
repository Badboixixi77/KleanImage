/**
 * Seed script — populates Sanity with all 15 services,
 * placeholder testimonials, FAQs, and site settings.
 *
 * Run from studio-kleanimage folder:
 *   npx tsx seed.ts
 */

import { createClient } from "@sanity/client";

const TOKEN = process.env.SANITY_TOKEN ?? "";

const client = createClient({
  projectId: "j501fwtj",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
  token: TOKEN,
});

const SERVICES = [
  { _id: "service-business-cards", name: "Business Cards", slug: "business-cards", category: "Print", shortDescription: "Professional cards that make lasting first impressions.", turnaround: "2–3 business days", moq: 100, sortOrder: 10 },
  { _id: "service-flyers-leaflets", name: "Flyers & Leaflets", slug: "flyers-leaflets", category: "Print", shortDescription: "Eye-catching flyers for events, promotions, and campaigns.", turnaround: "1–2 business days", moq: 100, sortOrder: 20 },
  { _id: "service-banners-flex", name: "Banners & Flex", slug: "banners-flex", category: "Large Format", shortDescription: "High-impact outdoor and indoor banners for events and promos.", turnaround: "1–2 business days", moq: 1, sortOrder: 30 },
  { _id: "service-stickers-labels", name: "Stickers & Labels", slug: "stickers-labels", category: "Print", shortDescription: "Custom stickers and product labels for any purpose.", turnaround: "2–3 business days", moq: 50, sortOrder: 40 },
  { _id: "service-branded-t-shirts", name: "Branded T-Shirts", slug: "branded-t-shirts", category: "Branded Merchandise", shortDescription: "Custom-printed T-shirts with your logo or design.", turnaround: "3–5 business days", moq: 10, sortOrder: 50 },
  { _id: "service-branded-caps", name: "Branded Caps", slug: "branded-caps", category: "Branded Merchandise", shortDescription: "Embroidered or printed caps with your brand.", turnaround: "3–5 business days", moq: 10, sortOrder: 60 },
  { _id: "service-branded-mugs", name: "Branded Mugs", slug: "branded-mugs", category: "Branded Merchandise", shortDescription: "Custom-printed mugs — perfect for gifts and corporate giveaways.", turnaround: "3–5 business days", moq: 12, sortOrder: 70 },
  { _id: "service-calendars", name: "Calendars", slug: "calendars", category: "Print", shortDescription: "Wall and desk calendars with your brand, photos, or artwork.", turnaround: "5–7 business days", moq: 20, sortOrder: 80 },
  { _id: "service-wedding-event-materials", name: "Wedding & Event Materials", slug: "wedding-event-materials", category: "Events", shortDescription: "Invitations, programmes, table cards, and all your event print needs.", turnaround: "3–5 business days", moq: 50, sortOrder: 90 },
  { _id: "service-packaging", name: "Packaging", slug: "packaging", category: "Packaging", shortDescription: "Custom-printed packaging for products of all sizes.", turnaround: "5–7 business days", moq: 50, sortOrder: 100 },
  { _id: "service-id-cards", name: "ID Cards", slug: "id-cards", category: "Print", shortDescription: "Staff ID cards, student IDs, and event passes.", turnaround: "1–2 business days", moq: 10, sortOrder: 110 },
  { _id: "service-brand-design", name: "Brand Design", slug: "brand-design", category: "Design Services", shortDescription: "Logo design and full brand identity packages.", turnaround: "5–7 business days", moq: 1, sortOrder: 120 },
  { _id: "service-box-branding", name: "Box Branding", slug: "box-branding", category: "Packaging", shortDescription: "Custom-printed packaging boxes that elevate your product.", turnaround: "5–7 business days", moq: 20, sortOrder: 130 },
  { _id: "service-amazing-souvenirs", name: "Amazing Souvenirs", slug: "amazing-souvenirs", category: "Branded Merchandise", shortDescription: "Custom promotional items and branded giveaways.", turnaround: "3–5 business days", moq: 10, sortOrder: 140 },
  { _id: "service-business-branding", name: "Business Branding", slug: "business-branding", category: "Design Services", shortDescription: "Complete corporate identity — stationery, brand kits, and more.", turnaround: "5–10 business days", moq: 1, sortOrder: 150 },
];

async function seed() {
  console.log("🌱 Seeding Sanity dataset: production\n");

  // Test connection first
  try {
    await client.fetch('*[_type == "sanity.imageAsset"][0]');
    console.log("✅ Connected to Sanity\n");
  } catch (err) {
    console.error("❌ Cannot connect to Sanity:", err);
    process.exit(1);
  }

  // Services
  for (const s of SERVICES) {
    try {
      await client.createOrReplace({
        _type: "service",
        _id: s._id,
        name: s.name,
        slug: { _type: "slug", current: s.slug },
        category: s.category,
        shortDescription: s.shortDescription,
        turnaround: s.turnaround,
        moq: s.moq,
        isActive: true,
        sortOrder: s.sortOrder,
      });
      console.log(`✅ service: ${s.name}`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`❌ service ${s.name}:`, msg.split("\n")[0]);
    }
  }

  // Testimonials
  const testimonials = [
    { _id: "testimonial-1", reviewerName: "Chukwuemeka Obi", reviewerRole: "CEO, Obi Ventures", body: "Klean Image printed our event banners overnight and the quality was exceptional. Will definitely be coming back for all our printing needs.", rating: 5 },
    { _id: "testimonial-2", reviewerName: "Adaeze Nwosu", reviewerRole: "Event Planner", body: "Fast delivery, beautiful prints, and very professional service. They handled our wedding invitations and stationery perfectly.", rating: 5 },
    { _id: "testimonial-3", reviewerName: "Pastor Biodun Adeyemi", reviewerRole: "Lead Pastor, Grace Chapel", body: "We order our flyers and banners from Klean Image regularly. Always on time, always quality. Highly recommended.", rating: 5 },
  ];

  for (const t of testimonials) {
    try {
      await client.createOrReplace({ _type: "testimonial", ...t, isActive: true });
      console.log(`✅ testimonial: ${t.reviewerName}`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`❌ testimonial ${t.reviewerName}:`, msg.split("\n")[0]);
    }
  }

  // FAQs
  const faqs = [
    { _id: "faq-1", question: "What is your minimum order quantity?", answer: [{ _type: "block", _key: "a1", style: "normal", markDefs: [], children: [{ _type: "span", _key: "s1", text: "MOQs vary by product: Business cards from 100, banners from 1, branded merchandise from 10. Contact us for specific product MOQs.", marks: [] }] }], category: "Ordering", sortOrder: 10 },
    { _id: "faq-2", question: "How long does printing take?", answer: [{ _type: "block", _key: "a2", style: "normal", markDefs: [], children: [{ _type: "span", _key: "s2", text: "Flyers and banners: 1–2 days. Business cards: 2–3 days. Branded merchandise: 3–5 days. Turnaround starts after artwork approval and payment.", marks: [] }] }], category: "Ordering", sortOrder: 20 },
    { _id: "faq-3", question: "What file formats do you accept?", answer: [{ _type: "block", _key: "a3", style: "normal", markDefs: [], children: [{ _type: "span", _key: "s3", text: "We accept PDF, PNG, JPG, AI, PSD, CDR, and ZIP. For best results, provide 300 DPI files with 3mm bleed.", marks: [] }] }], category: "Files & Artwork", sortOrder: 30 },
    { _id: "faq-4", question: "Do you offer delivery?", answer: [{ _type: "block", _key: "a4", style: "normal", markDefs: [], children: [{ _type: "span", _key: "s4", text: "Yes, we deliver across Lagos. Fees depend on location and are included in your quote. You can also pick up from 43 Shipeolu Street, Shomolu.", marks: [] }] }], category: "Delivery", sortOrder: 40 },
    { _id: "faq-5", question: "How do I get a price quote?", answer: [{ _type: "block", _key: "a5", style: "normal", markDefs: [], children: [{ _type: "span", _key: "s5", text: "Fill out the quote form on our website or message us on WhatsApp (+2348082996711) with your product, quantity, size, and deadline.", marks: [] }] }], category: "Pricing", sortOrder: 50 },
  ];

  for (const f of faqs) {
    try {
      await client.createOrReplace({ _type: "faq", ...f, isActive: true });
      console.log(`✅ faq: ${f.question}`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : String(err);
      console.error(`❌ faq:`, msg.split("\n")[0]);
    }
  }

  // Site settings
  try {
    await client.createOrReplace({
      _type: "siteSettings",
      _id: "siteSettings",
      siteName: "Klean Image Creative Printing Solutions",
      tagline: "Creative • Printing • Solutions",
      whatsapp: "+2348082996711",
      address: "43, Shipeolu Street, Shomolu, Lagos, Nigeria",
      hoursWeekday: "Monday – Friday: 8:00 am – 6:00 pm",
      hoursSaturday: "Saturday: 9:00 am – 4:00 pm",
    });
    console.log("✅ siteSettings");
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("❌ siteSettings:", msg.split("\n")[0]);
  }

  console.log("\n🎉 Seed complete! Open your Studio at http://localhost:3333 to review.");
}

seed();
