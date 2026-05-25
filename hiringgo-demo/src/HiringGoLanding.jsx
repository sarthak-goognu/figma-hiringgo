import { useState } from "react";

/* ─── DESIGN TOKENS ─────────────────────────────────────── */
const C = {
  blue: "#1565C0",
  blueDark: "#0D47A1",
  blueDeep: "#1254A8",
  bg: "#EEF5FF",
  bgWhite: "#FFFFFF",
  text: "#1A1A2E",
  muted: "#6B7280",
  border: "#E2E8F0",
  orange: "#F57C00",
  iconBg: "#E8F0FE",
};

const gStyle = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Inter', sans-serif; }
  a { text-decoration: none; }
  input, textarea { outline: none; }
  input::placeholder, textarea::placeholder { color: #9CA3AF; font-size: 13px; }
  button { cursor: pointer; font-family: 'Inter', sans-serif; }
`;

/* ─── SHARED COMPONENTS ─────────────────────────────────── */
const SectionHeading = ({ tag, title, subtitle, align = "center", dark = false }) => (
  <div style={{ textAlign: align, marginBottom: 40 }}>
    <div style={{ display: "flex", alignItems: "center", gap: 10, justifyContent: align === "center" ? "center" : "flex-start", marginBottom: 10 }}>
      <div style={{ width: 36, height: 3, background: dark ? "rgba(255,255,255,0.6)" : C.blue, borderRadius: 2 }} />
      <span style={{ fontSize: 13, fontWeight: 700, color: dark ? "#fff" : C.blue, letterSpacing: "2px", textTransform: "uppercase" }}>{tag}</span>
    </div>
    <h2 style={{ fontSize: 26, fontWeight: 800, color: dark ? "#fff" : C.text, marginBottom: subtitle ? 8 : 0 }}>{title}</h2>
    {subtitle && <p style={{ fontSize: 15, color: dark ? "rgba(255,255,255,0.75)" : C.muted, fontWeight: 500 }}>{subtitle}</p>}
  </div>
);

const BtnBlue = ({ children, style: sx }) => (
  <button style={{ background: C.blue, color: "#fff", border: "none", borderRadius: 8, padding: "13px 28px", fontSize: 14, fontWeight: 600, ...sx }}>{children}</button>
);
const BtnBluePill = ({ children, style: sx }) => (
  <button style={{ background: C.blue, color: "#fff", border: "none", borderRadius: 30, padding: "14px 36px", fontSize: 15, fontWeight: 600, ...sx }}>{children}</button>
);
const BtnOutlineWhite = ({ children, style: sx }) => (
  <button style={{ background: "transparent", color: "#fff", border: "2px solid rgba(255,255,255,0.7)", borderRadius: 8, padding: "12px 24px", fontSize: 14, fontWeight: 600, ...sx }}>{children}</button>
);
const BtnOutlineDark = ({ children, style: sx }) => (
  <button style={{ background: "#fff", color: C.text, border: `1px solid ${C.border}`, borderRadius: 8, padding: "12px 24px", fontSize: 14, fontWeight: 600, ...sx }}>{children}</button>
);

const Inner = ({ children, style: sx }) => (
  <div style={{ maxWidth: 1160, margin: "0 auto", padding: "0 32px", ...sx }}>{children}</div>
);

/* SVG icon components */
const IconPhone = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.64A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/>
  </svg>
);
const IconArrow = () => <span style={{ fontSize: 16 }}>→</span>;

/* Blue rounded square icon wrapper */
const BlueIconBox = ({ children, size = 48, light = false }) => (
  <div style={{
    width: size, height: size, borderRadius: 10,
    background: light ? C.iconBg : C.blue,
    display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0,
  }}>{children}</div>
);

/* ─── NAVBAR ─────────────────────────────────────────────── */
const Navbar = () => (
  <nav style={{ background: "#fff", borderBottom: `1px solid ${C.border}`, position: "sticky", top: 0, zIndex: 100 }}>
    <Inner style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 60 }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <svg width="28" height="28" viewBox="0 0 28 28">
          <rect width="28" height="28" rx="6" fill={C.blue}/>
          <text x="5" y="21" fontSize="18" fontWeight="900" fill="#fff" fontFamily="Inter">h</text>
        </svg>
        <span style={{ fontSize: 20, fontWeight: 800, color: C.blue, letterSpacing: "-0.5px" }}>
          hiring<span style={{ color: C.orange }}>Go</span>
          <span style={{ fontSize: 10, color: C.blue, verticalAlign: "super" }}>®</span>
        </span>
      </div>
      {/* Links */}
      <div style={{ display: "flex", gap: 32 }}>
        {["Services", "Why Choose us", "Industries", "How it works", "Why Outsource"].map(l => (
          <a key={l} href="#" style={{ fontSize: 13, color: C.muted, fontWeight: 500 }}>{l}</a>
        ))}
      </div>
      {/* CTA */}
      <a href="tel:+919971017767" style={{
        background: C.blue, color: "#fff", borderRadius: 30, padding: "9px 20px",
        fontSize: 13, fontWeight: 600, display: "flex", alignItems: "center", gap: 7,
      }}>
        <IconPhone /> +91 9971017767
      </a>
    </Inner>
  </nav>
);

/* ─── HERO ───────────────────────────────────────────────── */
const Hero = () => (
  <section style={{ background: C.bg, position: "relative", overflow: "hidden" }}>
    <Inner style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: 520, position: "relative" }}>
      {/* Left text */}
      <div style={{ padding: "64px 32px 64px 0", display: "flex", flexDirection: "column", justifyContent: "center", zIndex: 2, position: "relative" }}>
        <p style={{ fontSize: 13, color: C.muted, marginBottom: 20, display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 28, height: 2, background: C.text, display: "inline-block", borderRadius: 2 }} />
          Trusted by 200+ growing businesses across India
        </p>
        <h1 style={{ fontSize: 42, fontWeight: 900, lineHeight: 1.15, color: C.text, marginBottom: 18 }}>
          End-to-End <span style={{ color: C.blue }}>HR<br />Consulting Services</span> for<br />Modern Businesses
        </h1>
        <p style={{ fontSize: 14, color: C.muted, lineHeight: 1.75, marginBottom: 32, maxWidth: 420 }}>
          End-to-end HR consulting — recruitment, payroll, compliance, policies, and more. No in-house team required. Just results.
        </p>
        <div style={{ display: "flex", gap: 14, marginBottom: 32, alignItems: "center" }}>
          <BtnBlue style={{ borderRadius: 8, fontSize: 14 }}>Get Free HR Consultation</BtnBlue>
          <button style={{ background: "transparent", border: "none", display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600, color: C.text, cursor: "pointer" }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={C.text} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.64A2 2 0 012 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 7.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 14.92v2z"/>
            </svg>
            Talk to an Expert
          </button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* avatar stack */}
          <div style={{ display: "flex" }}>
            {[
              "https://randomuser.me/api/portraits/men/32.jpg",
              "https://randomuser.me/api/portraits/women/44.jpg",
              "https://randomuser.me/api/portraits/women/68.jpg",
            ].map((src, i) => (
              <img key={i} src={src} alt="" style={{ width: 34, height: 34, borderRadius: "50%", border: "2.5px solid #fff", marginLeft: i ? -10 : 0, objectFit: "cover" }} />
            ))}
          </div>
          <span style={{ fontSize: 13, color: C.muted }}>Trusted by <strong style={{ color: C.blue }}>500+</strong> companies</span>
        </div>
      </div>

      {/* Right: background photo + form card */}
      <div style={{ position: "relative" }}>
        {/* background image fills right half */}
        <img
          src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=800&fit=crop&q=85"
          alt="HR Professional"
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
        />
        {/* subtle dark overlay */}
        <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.15)" }} />
        {/* Floating form card */}
        <div style={{
          position: "absolute", top: "50%", right: 24, transform: "translateY(-50%)",
          background: "#fff", borderRadius: 14, boxShadow: "0 12px 48px rgba(0,0,0,0.18)",
          padding: "28px 28px", width: 360, zIndex: 3,
        }}>
          <h3 style={{ fontSize: 17, fontWeight: 700, textAlign: "center", marginBottom: 6 }}>Get Free HR Consultation</h3>
          <p style={{ fontSize: 12, color: C.muted, textAlign: "center", marginBottom: 20 }}>Fill in your detail– our HR expert will reach out within 24 hours.</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
            <HInput label="Full Name*" placeholder="Your Name" />
            <HInput label="Company" placeholder="Company Name" />
          </div>
          <HInput label="Business Email*" placeholder="Email" style={{ marginBottom: 10 }} />
          <HInput label="Contact Number*" placeholder="Your number" style={{ marginBottom: 10 }} />
          <HInput label="HR Requirement*" placeholder="" style={{ marginBottom: 16 }} />
          <button style={{
            background: C.blue, color: "#fff", border: "none", borderRadius: 8,
            padding: "13px", fontSize: 14, fontWeight: 600, width: "100%",
          }}>
            Get Free HR Consultation
          </button>
        </div>
      </div>
    </Inner>
  </section>
);

const HInput = ({ label, placeholder, style: sx }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 4, ...sx }}>
    <label style={{ fontSize: 11, fontWeight: 600, color: C.text }}>{label}</label>
    <input placeholder={placeholder} style={{
      border: `1px solid ${C.border}`, borderRadius: 6, padding: "9px 10px",
      fontSize: 13, fontFamily: "Inter, sans-serif", width: "100%",
    }} />
  </div>
);

/* ─── TRUST BADGES ───────────────────────────────────────── */
const badges = [
  { label: "Expert HR Teams", desc: "Experienced professionals dedicated to your success.", icon: "👥" },
  { label: "Compliant & Secure", desc: "100% compliance with labor laws & data security.", icon: "🛡️" },
  { label: "Scalable Solutions", desc: "Flexible services to match your business growth.", icon: "📈" },
  { label: "Cost Effective", desc: "Reduce costs and improve operational efficiency.", icon: "₹" },
];
const TrustBadges = () => (
  <div style={{ background: "#fff", padding: "0 32px" }}>
    <Inner style={{ padding: 0 }}>
      <div style={{
        background: "#fff", borderRadius: 14, boxShadow: "0 4px 24px rgba(0,0,0,0.07)",
        display: "grid", gridTemplateColumns: "repeat(4,1fr)", margin: "-28px 0 0",
        position: "relative", zIndex: 4,
      }}>
        {badges.map((b, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "flex-start", gap: 14, padding: "24px 20px",
            borderRight: i < 3 ? `1px solid ${C.border}` : "none",
          }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: C.blue, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>
              {b.icon}
            </div>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 4 }}>{b.label}</div>
              <div style={{ fontSize: 12, color: C.muted, lineHeight: 1.5 }}>{b.desc}</div>
            </div>
          </div>
        ))}
      </div>
    </Inner>
  </div>
);

/* ─── BLUE BANNER ────────────────────────────────────────── */
const BlueBanner = () => (
  <div style={{ background: C.blue, padding: "14px 32px", marginTop: 32 }}>
    <Inner style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <p style={{ color: "#fff", fontSize: 14, fontWeight: 600 }}>HR solutions designed for startups, SMEs, and growing enterprises</p>
      <BtnOutlineWhite style={{ padding: "9px 20px", fontSize: 13, borderRadius: 8 }}>Schedule a Call</BtnOutlineWhite>
    </Inner>
  </div>
);

/* ─── OUR SERVICES ───────────────────────────────────────── */
const services = [
  { title: "Recruitment & Hiring Support", desc: "We help businesses streamline hiring processes, shortlist quality candidates.", icon: "👤" },
  { title: "HR Policy & Documentation", desc: "Clear, compliant HR documentation for your business.", icon: "📄" },
  { title: "Performance Management", desc: "Structured performance review systems, KPI tracking.", icon: "👥" },
  { title: "Payroll Coordination", desc: "Support for payroll processes, HR compliance, employee records.", icon: "💼" },
  { title: "Virtual HR Services", desc: "Dedicated remote HR support for startups and businesses.", icon: "🔍" },
];
const Services = () => (
  <section style={{ background: C.bg, padding: "72px 32px" }}>
    <Inner style={{ padding: 0 }}>
      <SectionHeading tag="OUR SERVICES" title="Comprehensive HR for every stage of your business" align="center" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 16, marginBottom: 40 }}>
        {services.map((sv, i) => (
          <div key={i} style={{
            background: "#fff", borderRadius: 12, padding: "24px 18px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.05)", display: "flex", flexDirection: "column",
          }}>
            <BlueIconBox size={44} light>
              <span style={{ fontSize: 20 }}>{sv.icon}</span>
            </BlueIconBox>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: C.text, margin: "14px 0 8px", lineHeight: 1.35 }}>{sv.title}</h3>
            <p style={{ fontSize: 12, color: C.muted, lineHeight: 1.65, flex: 1 }}>{sv.desc}</p>
            <a href="#" style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, fontWeight: 600, color: C.blue, marginTop: 16 }}>
              Know More <IconArrow />
            </a>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center" }}>
        <BtnBluePill>Explore Services</BtnBluePill>
      </div>
    </Inner>
  </section>
);

/* ─── STATS BAR ──────────────────────────────────────────── */
const stats = [
  { n: "100+", label: "Experts in Team", icon: "👥" },
  { n: "12+",  label: "Years of experience", icon: "🏆" },
  { n: "100+", label: "Active engagements", icon: "💼" },
  { n: "500+", label: "Happy customers", icon: "😊" },
];
const StatsBar = () => (
  <div style={{ background: C.bg, padding: "0 32px 48px" }}>
    <Inner style={{ padding: 0 }}>
      <div style={{
        background: C.blue, borderRadius: 14, padding: "32px 24px",
        display: "grid", gridTemplateColumns: "repeat(4,1fr)",
      }}>
        {stats.map((st, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", gap: 16, justifyContent: "center",
            borderRight: i < 3 ? "1px solid rgba(255,255,255,0.2)" : "none", padding: "0 12px",
          }}>
            <span style={{ fontSize: 30 }}>{st.icon}</span>
            <div>
              <div style={{ fontSize: 30, fontWeight: 800, color: "#fff", lineHeight: 1 }}>{st.n}</div>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", marginTop: 3 }}>{st.label}</div>
            </div>
          </div>
        ))}
      </div>
    </Inner>
  </div>
);

/* ─── WHY HIRINGGO ───────────────────────────────────────── */
const whyPoints = [
  "Dedicated HR support for your business",
  "Customized HR strategies based on company size and goals",
  "Faster employee onboarding and HR operations",
  "Cost-effective alternative to an in-house HR department",
  "Experienced HR professionals across multiple industries",
];
const WhyHiringGo = () => (
  <section style={{ background: C.blueDeep, padding: "72px 32px" }}>
    <Inner style={{ padding: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 56, alignItems: "center" }}>
      {/* Left */}
      <div>
        <SectionHeading tag="WHY BUSINESS CHOOSE HIRINGGO" title="Your Trusted HR Consulting Partner" align="left" dark />
        <div style={{ display: "flex", flexDirection: "column", gap: 22, marginBottom: 36 }}>
          {whyPoints.map((pt, i) => (
            <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
              <div style={{
                width: 38, height: 38, borderRadius: "50%", border: "2px solid rgba(255,255,255,0.5)",
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 13, fontWeight: 700, color: "#fff", flexShrink: 0,
              }}>0{i + 1}</div>
              <p style={{ fontSize: 15, color: "rgba(255,255,255,0.9)", lineHeight: 1.55, paddingTop: 8 }}>{pt}</p>
            </div>
          ))}
        </div>
        <BtnOutlineWhite>Build Your HR Team</BtnOutlineWhite>
      </div>
      {/* Right: two images stacked */}
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <img
          src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&h=280&fit=crop&q=85"
          alt="Team high five"
          style={{ width: "100%", height: 260, objectFit: "cover", borderRadius: 12 }}
        />
        <img
          src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&h=200&fit=crop&q=85"
          alt="Open office"
          style={{ width: "100%", height: 190, objectFit: "cover", borderRadius: 12 }}
        />
      </div>
    </Inner>
  </section>
);

/* ─── CTA STRIP ──────────────────────────────────────────── */
const CtaStrip = () => (
  <section style={{ background: C.bg, padding: "40px 32px" }}>
    <Inner style={{ padding: 0 }}>
      <div style={{
        background: C.blue, borderRadius: 14, padding: "28px 40px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <p style={{ fontSize: 17, fontWeight: 700, color: "#fff", maxWidth: 400, lineHeight: 1.5 }}>
          Ready to get started? Your first consultation is completely free.
        </p>
        <BtnOutlineWhite>Connect with our Team</BtnOutlineWhite>
      </div>
    </Inner>
  </section>
);

/* ─── INDUSTRIES ─────────────────────────────────────────── */
const industries = [
  { title: "Startups & SMEs",  desc: "Agile HR for fast-moving, resource-conscious teams", icon: "🚀" },
  { title: "Digital Agencies", desc: "Creative workforce & contract management", icon: "📱" },
  { title: "Healthcare",       desc: "Compliance-first HR for regulated environments", icon: "🏥" },
  { title: "Education",        desc: "Faculty, admin & seasonal staffing support", icon: "🎓" },
  { title: "Manufacturing",    desc: "High-volume workforce planning & compliance", icon: "🏭" },
  { title: "Logistics",        desc: "Driver & ops team hiring at scale", icon: "🚛" },
  { title: "E-commerce",       desc: "Seasonal scaling & retention strategies", icon: "🛒" },
  { title: "IT & Technology",  desc: "Agile HR for fast-moving, resource-conscious teams", icon: "💻" },
];
const Industries = () => (
  <section style={{ background: C.bg, padding: "0 32px 72px" }}>
    <Inner style={{ padding: 0 }}>
      <SectionHeading tag="INDUSTRIES WE SERVE" title="HR Solutions Across Multiple Industries" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 8, marginBottom: 40 }}>
        {industries.map((ind, i) => (
          <div key={i} style={{ textAlign: "center", padding: "28px 16px" }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 14 }}>
              <BlueIconBox size={50}><span style={{ fontSize: 22 }}>{ind.icon}</span></BlueIconBox>
            </div>
            <div style={{ fontSize: 14, fontWeight: 700, color: C.text, marginBottom: 6 }}>{ind.title}</div>
            <p style={{ fontSize: 12, color: C.muted, lineHeight: 1.55 }}>{ind.desc}</p>
          </div>
        ))}
      </div>
      <div style={{ textAlign: "center" }}>
        <BtnBluePill>Explore Industries</BtnBluePill>
      </div>
    </Inner>
  </section>
);

/* ─── HOW IT WORKS ───────────────────────────────────────── */
const howSteps = [
  { title: "Share Your HR Requirements",       desc: "Tell us about your business challenges, hiring needs, or HR management requirements.", icon: "📋" },
  { title: "Connect With An HR Specialist",    desc: "Our HR consultants analyze your requirements and recommend the right HR strategy.", icon: "🔗" },
  { title: "Implement Customized HR Solutions",desc: "We execute and manage HR processes aligned with your business goals.", icon: "✅" },
  { title: "Continuous HR Support",            desc: "Receive ongoing HR guidance and operational support as your business grows.", icon: "🔔" },
];
const HowItWorks = () => (
  <section style={{ background: C.bg, padding: "0 32px 72px" }}>
    <Inner style={{ padding: 0 }}>
      <SectionHeading tag="HOW IT WORKS" title="Simple & Efficient HR Consulting Process" subtitle="Simple & Efficient HR Consulting Process" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, position: "relative", alignItems: "flex-start" }}>
        {/* curved dashed arrows */}
        {[1,2,3].map(i => (
          <div key={i} style={{
            position: "absolute",
            top: 36,
            left: `calc(${i * 25}% - 4px)`,
            width: "calc(25% - 8px)",
            height: 28,
            display: "flex", alignItems: "center", justifyContent: "center",
            zIndex: 0,
          }}>
            <svg width="100%" height="28" viewBox="0 0 120 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 20 Q60 0 116 20" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="5 4" fill="none"/>
              <polygon points="116,17 116,23 121,20" fill="#93C5FD"/>
            </svg>
          </div>
        ))}
        {howSteps.map((step, i) => (
          <div key={i} style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
            <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
              <div style={{
                width: 64, height: 64, background: "#fff", borderRadius: 14,
                boxShadow: "0 2px 16px rgba(21,101,192,0.12)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <BlueIconBox size={44}><span style={{ fontSize: 20 }}>{step.icon}</span></BlueIconBox>
              </div>
            </div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.blue, marginBottom: 8, lineHeight: 1.3 }}>{step.title}</div>
            <p style={{ fontSize: 12, color: C.muted, lineHeight: 1.65 }}>{step.desc}</p>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 40 }}>
        <BtnBlue style={{ display: "flex", alignItems: "center", gap: 8, borderRadius: 8, fontSize: 14 }}>
          → Enquire Now
        </BtnBlue>
      </div>
    </Inner>
  </section>
);

/* ─── WHY OUTSOURCE ──────────────────────────────────────── */
const outCards = [
  { title: "Reduce operational workload",     img: "https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=200&fit=crop&q=80" },
  { title: "Improve employee management",     img: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=200&fit=crop&q=80" },
  { title: "Ensure HR process consistency",   img: "https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&h=200&fit=crop&q=80" },
  { title: "Save hiring and management costs",img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=200&fit=crop&q=80" },
];
const WhyOutsource = () => (
  <section style={{ background: C.bg, padding: "0 32px 72px" }}>
    <Inner style={{ padding: 0 }}>
      <SectionHeading tag="WHY OUTSOURCE HR?" title="Benefits of HR Consulting Services" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 32 }}>
        {outCards.map((c, i) => (
          <div key={i} style={{ background: "#fff", borderRadius: 14, overflow: "hidden", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", position: "relative" }}>
            {/* numbered badge */}
            <div style={{
              position: "absolute", top: 12, left: 12, width: 32, height: 32,
              background: C.blue, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 12, fontWeight: 700, color: "#fff", zIndex: 1,
            }}>0{i + 1}</div>
            <img src={c.img} alt={c.title} style={{ width: "100%", height: 165, objectFit: "cover", display: "block" }} />
            <div style={{ padding: "18px 16px" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: C.text, textAlign: "center", lineHeight: 1.4 }}>{c.title}</div>
            </div>
          </div>
        ))}
      </div>
      {/* CTA banner */}
      <div style={{
        background: C.blue, borderRadius: 14, padding: "28px 40px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div>
          <p style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>Stop leaving HR to chance.</p>
          <p style={{ fontSize: 16, fontWeight: 700, color: "#fff" }}>Get expert support, free for the first call.</p>
        </div>
        <BtnOutlineWhite>Get Expert Assistance</BtnOutlineWhite>
      </div>
    </Inner>
  </section>
);

/* ─── CLIENT STORIES ─────────────────────────────────────── */
const testimonials = [
  { name: "Ankit Rathore", role: "CEO, TechFlow Solutions", initials: "AR",
    text: '"HiringGo helped us streamline employee management and cut our HR workload significantly. We went from chaos to clarity in under a month — highly recommend."' },
  { name: "Ankit Rathore", role: "CEO, TechFlow Solutions", initials: "AR",
    text: '"HiringGo helped us streamline employee management and cut our HR workload significantly. We went from chaos to clarity in under a month — highly recommend."' },
];
const ClientStories = () => (
  <section style={{ background: C.bg, padding: "0 32px 72px" }}>
    <Inner style={{ padding: 0 }}>
      <SectionHeading tag="CLIENT STORIES" title="What Businesses Say About Us" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {testimonials.map((t, i) => (
          <div key={i} style={{ background: C.blue, borderRadius: 14, padding: "28px 28px" }}>
            <div style={{ color: "#FFD700", fontSize: 18, letterSpacing: 2, marginBottom: 14 }}>★★★★★</div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.92)", lineHeight: 1.75, marginBottom: 20 }}>{t.text}</p>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{
                width: 38, height: 38, borderRadius: "50%", background: "rgba(255,255,255,0.18)",
                display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 700, color: "#fff",
              }}>{t.initials}</div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#fff" }}>{t.name}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.65)" }}>{t.role}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Inner>
  </section>
);

/* ─── READY TO SIMPLIFY ──────────────────────────────────── */
const SimplifyHR = () => (
  <section style={{ background: C.bg, padding: "0 32px 72px" }}>
    <Inner style={{ padding: 0 }}>
      <SectionHeading tag="READY TO SIMPLIFY YOUR HR" title="" />
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40, alignItems: "center" }}>
        {/* Form card */}
        <div style={{ background: "#fff", borderRadius: 14, padding: "36px 32px", boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
          <h3 style={{ fontSize: 20, fontWeight: 700, color: C.text, textAlign: "center", marginBottom: 6 }}>Get Free HR Consultation</h3>
          <p style={{ fontSize: 13, color: C.muted, textAlign: "center", marginBottom: 28 }}>Fill in your detail– our HR expert will reach out within 24 hours.</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
            <SimplifyInput label="Full Name" placeholder="Enter your name" />
            <SimplifyInput label="Phone Number" placeholder="Your phone number" />
          </div>
          <SimplifyInput label="Business Email" placeholder="Enter your email" style={{ marginBottom: 12 }} />
          <div style={{ display: "flex", flexDirection: "column", gap: 4, marginBottom: 20 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: C.text }}>Type your message</label>
            <textarea placeholder="Type here" rows={3} style={{
              border: `1px solid ${C.border}`, borderRadius: 6, padding: "10px 12px",
              fontSize: 13, fontFamily: "Inter, sans-serif", resize: "none",
            }} />
          </div>
          <button style={{
            background: C.blue, color: "#fff", border: "none", borderRadius: 8,
            padding: "14px", fontSize: 14, fontWeight: 600, width: "100%",
          }}>Send Enquiry →</button>
        </div>
        {/* Woman image */}
        <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end" }}>
          <img
            src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500&h=580&fit=crop&q=85"
            alt="HR Consultant"
            style={{ width: "88%", borderRadius: 12, objectFit: "cover", objectPosition: "center top" }}
          />
        </div>
      </div>
    </Inner>
  </section>
);

const SimplifyInput = ({ label, placeholder, style: sx }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 4, ...sx }}>
    <label style={{ fontSize: 12, fontWeight: 600, color: C.text }}>{label}</label>
    <input placeholder={placeholder} style={{
      border: `1px solid ${C.border}`, borderRadius: 6, padding: "11px 12px",
      fontSize: 13, fontFamily: "Inter, sans-serif",
    }} />
  </div>
);

/* ─── FOOTER CTA ─────────────────────────────────────────── */
const FooterCta = () => (
  <div style={{
    background: "linear-gradient(135deg, #1254A8 0%, #1B8FD4 100%)",
    padding: "72px 32px", textAlign: "center",
  }}>
    <h2 style={{ fontSize: 34, fontWeight: 800, color: "#fff", marginBottom: 14, maxWidth: 800, margin: "0 auto 16px" }}>
      Need Reliable HR Consulting Support for Your Business?
    </h2>
    <p style={{ color: "rgba(255,255,255,0.82)", fontSize: 15, marginBottom: 6, marginTop: 16 }}>
      Partner with experienced HR consultants to simplify recruitment, employee management, and HR operations.
    </p>
    <p style={{ color: "rgba(255,255,255,0.82)", fontSize: 15, marginBottom: 36 }}>
      Get expert HR guidance tailored to your business needs.
    </p>
    <button style={{
      background: "#fff", color: C.blue, border: "none", borderRadius: 8,
      padding: "14px 36px", fontSize: 15, fontWeight: 700, cursor: "pointer",
    }}>
      Get Free HR Consultation
    </button>
  </div>
);

/* ─── FOOTER ─────────────────────────────────────────────── */
const Footer = () => (
  <footer style={{ background: "#F3F4F6", padding: "22px 32px", textAlign: "center" }}>
    <p style={{ fontSize: 12, color: C.muted, marginBottom: 4 }}>
      Aaganera Consulting Private Limited Unit No. 538, 5th Floor, JMD Megapolis, Sohna Road, Gurugram-122018 +91–9971017767
    </p>
    <p style={{ fontSize: 12, color: C.muted }}>© 2013 –2026 HiringGo. All rights reserved.</p>
  </footer>
);

/* ─── APP ROOT ───────────────────────────────────────────── */
export default function HiringGoLanding() {
  return (
    <>
      <style>{gStyle}</style>
      <Navbar />
      <Hero />
      <TrustBadges />
      <BlueBanner />
      <Services />
      <StatsBar />
      <WhyHiringGo />
      <CtaStrip />
      <Industries />
      <HowItWorks />
      <WhyOutsource />
      <ClientStories />
      <SimplifyHR />
      <FooterCta />
      <Footer />
    </>
  );
}