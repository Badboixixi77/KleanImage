/**
 * Social Media Flyer Generator — /flyers
 * Opens in browser. Each flyer is a fixed-size div.
 * Screenshot each one using browser DevTools or a screenshot tool.
 *
 * Sizes:
 * - Square (1080×1080): Instagram feed, Facebook feed
 * - Story (1080×1920): Instagram story, Facebook story, WhatsApp status
 * - Landscape (1200×628): Facebook/LinkedIn ad, Twitter card
 */

export default function FlyersPage() {
  return (
    <div className="bg-gray-950 min-h-screen py-10 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-white text-3xl font-bold mb-2">
            Klean Image — Social Media Flyers
          </h1>
          <p className="text-gray-400 text-sm">
            Right-click any flyer → "Save image as" or take a screenshot.
            Post on Instagram, Facebook, WhatsApp Status, and Twitter/X.
          </p>
        </div>

        <div className="space-y-16">

          {/* ── FLYER 1: General Brand Awareness (Square) ──────────── */}
          <FloodSection title="Flyer 1 — Brand Awareness (Instagram / Facebook Feed)" size="1080×1080">
            <div
              style={{
                width: 540, height: 540,
                background: "linear-gradient(135deg, #1a1a1a 0%, #2d1a2e 100%)",
                position: "relative",
                overflow: "hidden",
                fontFamily: "Arial, sans-serif",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: 48,
              }}
            >
              {/* BG accent circles */}
              <div style={{ position: "absolute", top: -60, right: -60, width: 240, height: 240, borderRadius: "50%", background: "#E91E8C", opacity: 0.15, filter: "blur(40px)" }} />
              <div style={{ position: "absolute", bottom: -40, left: -40, width: 180, height: 180, borderRadius: "50%", background: "#00AEEF", opacity: 0.12, filter: "blur(30px)" }} />

              {/* Top — Logo area */}
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 32 }}>
                  {/* CMYK circles mini */}
                  <div style={{ position: "relative", width: 36, height: 36 }}>
                    <div style={{ position: "absolute", top: 0, left: 0, width: 20, height: 20, borderRadius: "50%", background: "#FFE600", opacity: 0.9 }} />
                    <div style={{ position: "absolute", top: 0, left: 10, width: 20, height: 20, borderRadius: "50%", background: "#00AEEF", opacity: 0.85 }} />
                    <div style={{ position: "absolute", top: 10, left: 5, width: 20, height: 20, borderRadius: "50%", background: "#E91E8C", opacity: 0.85 }} />
                  </div>
                  <div>
                    <span style={{ color: "#fff", fontWeight: 900, fontSize: 18, letterSpacing: 1 }}>KLEAN </span>
                    <span style={{ color: "#E91E8C", fontWeight: 900, fontSize: 18, letterSpacing: 1 }}>IMAGE</span>
                  </div>
                </div>

                <div style={{ color: "#E91E8C", fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>
                  Creative · Printing · Solutions
                </div>

                <h2 style={{ color: "#fff", fontSize: 36, fontWeight: 900, lineHeight: 1.2, margin: 0 }}>
                  Your Vision,<br />
                  <span style={{ color: "#E91E8C" }}>Printed Perfectly</span>
                </h2>
              </div>

              {/* Middle — Services */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "24px 0" }}>
                {["Business Cards", "Flyers", "Banners", "Branded Merch", "Brand Design", "Packaging"].map((s) => (
                  <span key={s} style={{ background: "rgba(255,255,255,0.08)", color: "#fff", borderRadius: 20, padding: "5px 12px", fontSize: 11, fontWeight: 600 }}>
                    {s}
                  </span>
                ))}
              </div>

              {/* Bottom — CTA */}
              <div>
                <div style={{ background: "#E91E8C", borderRadius: 8, padding: "12px 20px", display: "inline-block", marginBottom: 16 }}>
                  <span style={{ color: "#fff", fontWeight: 800, fontSize: 14 }}>📱 WhatsApp: +234 808 299 6711</span>
                </div>
                <div style={{ color: "#aaa", fontSize: 11 }}>📍 43 Shipeolu Street, Shomolu, Lagos</div>
                <div style={{ color: "#666", fontSize: 10, marginTop: 4 }}>klean-image.vercel.app</div>
              </div>
            </div>
          </FloodSection>

          {/* ── FLYER 2: Services Promo (Square) ───────────────────── */}
          <FloodSection title="Flyer 2 — Services Promo (Instagram / Facebook Feed)" size="1080×1080">
            <div
              style={{
                width: 540, height: 540,
                background: "#E91E8C",
                position: "relative",
                overflow: "hidden",
                fontFamily: "Arial, sans-serif",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: 48,
              }}
            >
              <div style={{ position: "absolute", top: -80, right: -80, width: 300, height: 300, borderRadius: "50%", background: "#fff", opacity: 0.07 }} />
              <div style={{ position: "absolute", bottom: -60, left: -60, width: 240, height: 240, borderRadius: "50%", background: "#1a1a1a", opacity: 0.15 }} />

              {/* Badge */}
              <div>
                <div style={{ background: "#fff", color: "#E91E8C", borderRadius: 20, padding: "4px 14px", display: "inline-block", fontSize: 11, fontWeight: 800, letterSpacing: 2, textTransform: "uppercase", marginBottom: 20 }}>
                  Quality Printing in Lagos
                </div>
                <h2 style={{ color: "#fff", fontSize: 38, fontWeight: 900, lineHeight: 1.15, margin: 0 }}>
                  We Print<br />Everything<br />You Need
                </h2>
              </div>

              {/* Service list */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, margin: "20px 0" }}>
                {[
                  "🖨 Business Cards", "📄 Flyers & Leaflets",
                  "🏳 Banners & Flex", "👕 Branded T-Shirts",
                  "📦 Box Branding", "🎁 Souvenirs & Gifts",
                  "🎨 Brand Design", "📋 ID Cards",
                ].map((s) => (
                  <div key={s} style={{ background: "rgba(0,0,0,0.15)", borderRadius: 8, padding: "8px 10px", color: "#fff", fontSize: 11, fontWeight: 700 }}>
                    {s}
                  </div>
                ))}
              </div>

              {/* Footer */}
              <div style={{ borderTop: "1px solid rgba(255,255,255,0.3)", paddingTop: 16, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                  <div style={{ color: "#fff", fontWeight: 900, fontSize: 13 }}>KLEAN <span style={{ color: "#1a1a1a" }}>IMAGE</span></div>
                  <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 10 }}>Shomolu, Lagos</div>
                </div>
                <div style={{ background: "#1a1a1a", borderRadius: 8, padding: "8px 14px" }}>
                  <div style={{ color: "#fff", fontSize: 11, fontWeight: 700 }}>+234 808 299 6711</div>
                </div>
              </div>
            </div>
          </FloodSection>

          {/* ── FLYER 3: WhatsApp / Quote CTA (Square) ─────────────── */}
          <FloodSection title="Flyer 3 — WhatsApp CTA (Instagram / Facebook Feed)" size="1080×1080">
            <div
              style={{
                width: 540, height: 540,
                background: "#1a1a1a",
                position: "relative",
                overflow: "hidden",
                fontFamily: "Arial, sans-serif",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: 48,
                textAlign: "center",
              }}
            >
              {/* Decorative ring */}
              <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", border: "1px solid rgba(233,30,140,0.2)", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
              <div style={{ position: "absolute", width: 300, height: 300, borderRadius: "50%", border: "1px solid rgba(233,30,140,0.15)", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />

              {/* WhatsApp icon big */}
              <div style={{ background: "#25D366", width: 72, height: 72, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, fontSize: 36 }}>
                💬
              </div>

              <div style={{ color: "#E91E8C", fontSize: 12, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 12 }}>
                Get a Free Quote
              </div>

              <h2 style={{ color: "#fff", fontSize: 32, fontWeight: 900, lineHeight: 1.2, margin: "0 0 16px" }}>
                Send Us a Message<br />on WhatsApp
              </h2>

              <p style={{ color: "#888", fontSize: 13, lineHeight: 1.6, marginBottom: 28 }}>
                Tell us what you need — we&apos;ll reply fast<br />with a price and timeline.
              </p>

              <div style={{ background: "#25D366", borderRadius: 50, padding: "14px 32px", marginBottom: 20 }}>
                <span style={{ color: "#fff", fontWeight: 800, fontSize: 16 }}>+234 808 299 6711</span>
              </div>

              <div style={{ color: "#555", fontSize: 11 }}>
                KLEAN <span style={{ color: "#E91E8C" }}>IMAGE</span> · Shomolu, Lagos
              </div>
            </div>
          </FloodSection>

          {/* ── FLYER 4: Landscape Ad (Facebook / Twitter) ─────────── */}
          <FloodSection title="Flyer 4 — Landscape Ad (Facebook Ad / Twitter Card)" size="1200×628">
            <div
              style={{
                width: 600, height: 314,
                background: "linear-gradient(135deg, #1a1a1a 60%, #E91E8C 100%)",
                position: "relative",
                overflow: "hidden",
                fontFamily: "Arial, sans-serif",
                display: "flex",
                alignItems: "center",
                padding: "32px 40px",
                gap: 32,
              }}
            >
              <div style={{ position: "absolute", right: -40, top: -40, width: 200, height: 200, borderRadius: "50%", background: "#E91E8C", opacity: 0.2, filter: "blur(30px)" }} />

              {/* Left — text */}
              <div style={{ flex: 1, zIndex: 1 }}>
                <div style={{ color: "#E91E8C", fontSize: 10, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 8 }}>
                  Lagos · Nigeria
                </div>
                <h2 style={{ color: "#fff", fontSize: 26, fontWeight: 900, lineHeight: 1.2, margin: "0 0 10px" }}>
                  Professional Printing<br />
                  <span style={{ color: "#E91E8C" }}>Fast. Quality. Affordable.</span>
                </h2>
                <p style={{ color: "#aaa", fontSize: 11, margin: "0 0 16px", lineHeight: 1.5 }}>
                  Business cards · Banners · Branded merch<br />
                  Design services · Packaging · Events
                </p>
                <div style={{ background: "#E91E8C", borderRadius: 6, padding: "8px 16px", display: "inline-block" }}>
                  <span style={{ color: "#fff", fontWeight: 800, fontSize: 12 }}>WhatsApp: +234 808 299 6711</span>
                </div>
              </div>

              {/* Right — logo block */}
              <div style={{ zIndex: 1, textAlign: "center", minWidth: 120 }}>
                <div style={{ position: "relative", width: 48, height: 48, margin: "0 auto 10px" }}>
                  <div style={{ position: "absolute", top: 0, left: 0, width: 26, height: 26, borderRadius: "50%", background: "#FFE600" }} />
                  <div style={{ position: "absolute", top: 0, left: 14, width: 26, height: 26, borderRadius: "50%", background: "#00AEEF", opacity: 0.9 }} />
                  <div style={{ position: "absolute", top: 14, left: 7, width: 26, height: 26, borderRadius: "50%", background: "#E91E8C", opacity: 0.9 }} />
                </div>
                <div style={{ color: "#fff", fontWeight: 900, fontSize: 14, letterSpacing: 1 }}>KLEAN</div>
                <div style={{ color: "#E91E8C", fontWeight: 900, fontSize: 14, letterSpacing: 1 }}>IMAGE</div>
                <div style={{ color: "#666", fontSize: 9, letterSpacing: 1, marginTop: 4 }}>CREATIVE · PRINTING</div>
              </div>
            </div>
          </FloodSection>

          {/* ── FLYER 5: Story / WhatsApp Status ───────────────────── */}
          <FloodSection title="Flyer 5 — Story / WhatsApp Status (1080×1920)" size="1080×1920">
            <div
              style={{
                width: 270, height: 480,
                background: "linear-gradient(180deg, #1a1a1a 0%, #2d1a2e 50%, #E91E8C 100%)",
                position: "relative",
                overflow: "hidden",
                fontFamily: "Arial, sans-serif",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: 28,
              }}
            >
              <div style={{ position: "absolute", top: -60, right: -60, width: 180, height: 180, borderRadius: "50%", background: "#E91E8C", opacity: 0.2, filter: "blur(30px)" }} />
              <div style={{ position: "absolute", bottom: 100, left: -40, width: 150, height: 150, borderRadius: "50%", background: "#00AEEF", opacity: 0.15, filter: "blur(25px)" }} />

              {/* Top */}
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
                  <div style={{ position: "relative", width: 28, height: 28 }}>
                    <div style={{ position: "absolute", top: 0, left: 0, width: 16, height: 16, borderRadius: "50%", background: "#FFE600" }} />
                    <div style={{ position: "absolute", top: 0, left: 8, width: 16, height: 16, borderRadius: "50%", background: "#00AEEF" }} />
                    <div style={{ position: "absolute", top: 8, left: 4, width: 16, height: 16, borderRadius: "50%", background: "#E91E8C" }} />
                  </div>
                  <div style={{ color: "#fff", fontWeight: 900, fontSize: 13 }}>
                    KLEAN <span style={{ color: "#E91E8C" }}>IMAGE</span>
                  </div>
                </div>

                <div style={{ color: "#E91E8C", fontSize: 9, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase", marginBottom: 10 }}>
                  Quality Printing · Shomolu Lagos
                </div>

                <h2 style={{ color: "#fff", fontSize: 28, fontWeight: 900, lineHeight: 1.2, margin: 0 }}>
                  Print Your<br />
                  <span style={{ color: "#E91E8C" }}>Business</span><br />
                  Vision Today
                </h2>
              </div>

              {/* Middle — services */}
              <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                {[
                  { icon: "🖨", label: "Business Cards & Flyers" },
                  { icon: "🏳", label: "Banners & Flex Prints" },
                  { icon: "👕", label: "Branded Merchandise" },
                  { icon: "🎨", label: "Brand Design & Identity" },
                  { icon: "📦", label: "Box Branding & Packaging" },
                ].map((s) => (
                  <div key={s.label} style={{ background: "rgba(255,255,255,0.08)", borderRadius: 8, padding: "8px 12px", display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 14 }}>{s.icon}</span>
                    <span style={{ color: "#fff", fontSize: 11, fontWeight: 600 }}>{s.label}</span>
                  </div>
                ))}
              </div>

              {/* Bottom CTA */}
              <div>
                <div style={{ background: "#25D366", borderRadius: 10, padding: "12px 16px", textAlign: "center", marginBottom: 10 }}>
                  <div style={{ color: "#fff", fontWeight: 900, fontSize: 13 }}>💬 WhatsApp Us Now</div>
                  <div style={{ color: "#fff", fontWeight: 700, fontSize: 15, marginTop: 2 }}>+234 808 299 6711</div>
                </div>
                <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 9, textAlign: "center" }}>
                  43 Shipeolu Street, Shomolu, Lagos
                </div>
              </div>
            </div>
          </FloodSection>

          {/* ── FLYER 6: Discount / Offer ──────────────────────────── */}
          <FloodSection title="Flyer 6 — Promo / Offer (Instagram / Facebook)" size="1080×1080">
            <div
              style={{
                width: 540, height: 540,
                background: "#fff",
                position: "relative",
                overflow: "hidden",
                fontFamily: "Arial, sans-serif",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                padding: 0,
                border: "3px solid #E91E8C",
                borderRadius: 16,
              }}
            >
              {/* Top band */}
              <div style={{ background: "#E91E8C", padding: "24px 40px 20px" }}>
                <div style={{ color: "#fff", fontSize: 10, fontWeight: 700, letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>
                  Klean Image · Shomolu Lagos
                </div>
                <h2 style={{ color: "#fff", fontSize: 32, fontWeight: 900, lineHeight: 1.2, margin: 0 }}>
                  Get Your Business<br />Printing Done Right
                </h2>
              </div>

              {/* Centre */}
              <div style={{ padding: "24px 40px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
                  {[
                    { icon: "✅", text: "Fast Turnaround" },
                    { icon: "✅", text: "Quality Guaranteed" },
                    { icon: "✅", text: "Competitive Prices" },
                    { icon: "✅", text: "Design Support" },
                  ].map((f) => (
                    <div key={f.text} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 14 }}>{f.icon}</span>
                      <span style={{ color: "#1a1a1a", fontSize: 12, fontWeight: 700 }}>{f.text}</span>
                    </div>
                  ))}
                </div>

                <p style={{ color: "#666", fontSize: 12, lineHeight: 1.6, margin: 0 }}>
                  From business cards to full brand packages —<br />
                  we handle everything under one roof.
                </p>
              </div>

              {/* Bottom CTA */}
              <div style={{ padding: "16px 40px 24px", borderTop: "1px solid #f0f0f0" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ color: "#1a1a1a", fontSize: 10, fontWeight: 700, letterSpacing: 2, textTransform: "uppercase" }}>Contact Us</div>
                    <div style={{ color: "#E91E8C", fontSize: 16, fontWeight: 900 }}>+234 808 299 6711</div>
                    <div style={{ color: "#888", fontSize: 10 }}>WhatsApp · Call · Visit</div>
                  </div>
                  <div style={{ background: "#1a1a1a", borderRadius: 10, padding: "10px 16px", textAlign: "center" }}>
                    <div style={{ color: "#E91E8C", fontWeight: 900, fontSize: 13, letterSpacing: 1 }}>KLEAN</div>
                    <div style={{ color: "#fff", fontWeight: 900, fontSize: 13, letterSpacing: 1 }}>IMAGE</div>
                  </div>
                </div>
              </div>
            </div>
          </FloodSection>

        </div>

        {/* Instructions */}
        <div className="mt-16 rounded-2xl border border-gray-700 bg-gray-900 p-8">
          <h2 className="text-white text-xl font-bold mb-4">How to use these flyers</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <h3 className="text-brand-magenta font-semibold mb-2">Taking screenshots</h3>
              <ul className="text-gray-400 text-sm space-y-1.5">
                <li>• Mac: <strong className="text-white">Cmd + Shift + 4</strong> → drag to select the flyer</li>
                <li>• Windows: <strong className="text-white">Win + Shift + S</strong> → drag to select</li>
                <li>• Or right-click the flyer → Inspect → find the div → right-click → "Capture node screenshot"</li>
              </ul>
            </div>
            <div>
              <h3 className="text-brand-magenta font-semibold mb-2">Where to post</h3>
              <ul className="text-gray-400 text-sm space-y-1.5">
                <li>• <strong className="text-white">Flyer 1, 2, 3, 6</strong> → Instagram feed, Facebook feed</li>
                <li>• <strong className="text-white">Flyer 4</strong> → Facebook/Instagram paid ads, Twitter</li>
                <li>• <strong className="text-white">Flyer 5</strong> → Instagram Story, WhatsApp Status, Facebook Story</li>
              </ul>
            </div>
            <div>
              <h3 className="text-brand-magenta font-semibold mb-2">Caption to use</h3>
              <div className="text-gray-400 text-sm bg-gray-800 rounded-lg p-3 font-mono text-xs leading-relaxed">
                Need quality printing in Lagos? 🖨<br />
                📍 43 Shipeolu Street, Shomolu<br />
                📱 WhatsApp: +234 808 299 6711<br />
                ✅ Business Cards · Flyers · Banners<br />
                ✅ Branded Merch · Design · Packaging<br /><br />
                DM us or click the link in bio to get a FREE quote! 👇<br />
                #printing #Lagos #Shomolu #BusinessCards #Branding
              </div>
            </div>
            <div>
              <h3 className="text-brand-magenta font-semibold mb-2">Hashtags to use</h3>
              <div className="text-gray-400 text-sm bg-gray-800 rounded-lg p-3 font-mono text-xs leading-relaxed">
                #PrintingLagos #LagosPrinting #Shomolu<br />
                #BusinessCards #Flyers #Banners<br />
                #BrandedMerchandise #BrandDesign<br />
                #NigeriaBusinessOwners #SMELagos<br />
                #PrintShop #KleanImage #LagosBusiness
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

function FloodSection({
  title,
  size,
  children,
}: {
  title: string;
  size: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-white font-semibold text-sm">{title}</h2>
        <span className="text-gray-500 text-xs bg-gray-800 rounded px-2 py-1">{size}</span>
      </div>
      <div className="flex justify-center bg-gray-900 rounded-2xl p-8">
        {children}
      </div>
    </div>
  );
}
