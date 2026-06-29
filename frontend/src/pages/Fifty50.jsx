import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Phone,
  MapPin,
  Clock,
  Instagram,
  Star,
  Martini,
  UtensilsCrossed,
  ArrowRight,
  Menu as MenuIcon,
  X,
  Wine,
  Beer,
  GlassWater,
  Soup,
  Sparkles,
} from "lucide-react";

const IMG = {
  hero: "https://images.unsplash.com/photo-1701722952679-beffce26d77a",
  ambience: "https://images.unsplash.com/photo-1709548145082-04d0cde481d4",
  cocktails: "https://images.unsplash.com/photo-1772311698901-fe3fa07141be",
  modernIndian: "https://images.unsplash.com/photo-1670058124043-4f55e08d0f8f",
  tandoori:
    "https://images.pexels.com/photos/36701437/pexels-photo-36701437.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
  spread: "https://images.unsplash.com/photo-1613292443284-8d10ef9383fe",
  continental: "https://images.unsplash.com/photo-1543826173-70651703c5a4",
};

const PHONE = "+919900062312";
const PHONE_DISPLAY = "+91 99000 62312";
const INSTA = "https://www.instagram.com/5050vibes/";
const MAPS =
  "https://maps.google.com/?q=Fifty+50+RMZ+Ecoworld+Bellandur+Bangalore";
const ADDRESS =
  "Ground Floor, RMZ Ecoworld, Marathahalli - Sarjapur Outer Ring Rd, Bellandur, Bengaluru, Karnataka 560103";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] },
  }),
};

const NAV_LINKS = [
  { label: "About", id: "about" },
  { label: "Menu", id: "menu" },
  { label: "Why Us", id: "why" },
  { label: "Find Us", id: "location" },
];

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0c0a09]/90 backdrop-blur-xl border-b border-white/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <button
          data-testid="nav-logo"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="font-display text-2xl tracking-wide text-white"
        >
          FIFTY<span className="text-amber">/</span>50
        </button>

        <nav className="hidden md:flex items-center gap-9">
          {NAV_LINKS.map((l) => (
            <button
              key={l.id}
              data-testid={`nav-${l.id}`}
              onClick={() => scrollTo(l.id)}
              className="text-sm font-medium text-white/70 hover:text-amber transition-colors duration-300"
            >
              {l.label}
            </button>
          ))}
          <a
            data-testid="nav-call-btn"
            href={`tel:${PHONE}`}
            className="inline-flex items-center gap-2 rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-[#0c0a09] hover:bg-amber/90 transition-all duration-300 hover:scale-105"
          >
            <Phone className="w-4 h-4" /> Call
          </a>
        </nav>

        <button
          data-testid="mobile-menu-toggle"
          className="md:hidden text-white"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="md:hidden bg-[#0c0a09]/95 backdrop-blur-xl border-t border-white/5 mt-3"
        >
          <div className="px-6 py-4 flex flex-col gap-4">
            {NAV_LINKS.map((l) => (
              <button
                key={l.id}
                data-testid={`mobile-nav-${l.id}`}
                onClick={() => {
                  scrollTo(l.id);
                  setOpen(false);
                }}
                className="text-left text-base font-medium text-white/80 hover:text-amber"
              >
                {l.label}
              </button>
            ))}
            <a
              data-testid="mobile-nav-call-btn"
              href={`tel:${PHONE}`}
              className="inline-flex items-center gap-2 rounded-full bg-amber px-5 py-2.5 text-sm font-semibold text-[#0c0a09] w-fit"
            >
              <Phone className="w-4 h-4" /> Call Now
            </a>
          </div>
        </motion.nav>
      )}
    </header>
  );
};

const Hero = () => (
  <section
    data-testid="hero-section"
    className="relative min-h-screen flex items-center overflow-hidden grain"
  >
    <div className="absolute inset-0">
      <img
        src={IMG.hero}
        alt="Fifty-50 bar ambience"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-[#0c0a09]/75 to-[#0c0a09]/40" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0c0a09]/80 to-transparent" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-6 w-full pt-24">
      <motion.div
        initial="hidden"
        animate="show"
        className="max-w-3xl"
      >
        <motion.div
          variants={fadeUp}
          custom={0}
          className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber/10 px-4 py-1.5 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-amber animate-pulse" />
          <span className="text-xs font-semibold tracking-widest uppercase text-amber">
            The bar next door · Bellandur
          </span>
        </motion.div>

        <motion.h1
          variants={fadeUp}
          custom={1}
          className="font-display text-7xl sm:text-8xl lg:text-[10rem] leading-[0.85] text-white"
        >
          FIFTY<span className="text-amber">/</span>50
        </motion.h1>

        <motion.p
          variants={fadeUp}
          custom={2}
          className="mt-6 text-3xl sm:text-4xl font-bold text-white/95"
        >
          Drinks. Vibes. <span className="text-amber">Good Times.</span>
        </motion.p>

        <motion.p
          variants={fadeUp}
          custom={3}
          className="mt-4 text-base sm:text-lg text-white/65 max-w-xl"
        >
          Open daily from 12 PM · RMZ Ecoworld, Bellandur. Crafted cocktails,
          modern Indian plates and the kind of evenings you'll only half
          remember.
        </motion.p>

        <motion.div
          variants={fadeUp}
          custom={4}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <button
            data-testid="hero-find-us-btn"
            onClick={() => scrollTo("location")}
            className="group inline-flex items-center gap-2 rounded-full bg-amber px-8 py-4 text-base font-semibold text-[#0c0a09] hover:bg-amber/90 transition-all duration-300 hover:scale-105"
          >
            <MapPin className="w-5 h-5" /> Find Us
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            data-testid="hero-call-btn"
            href={`tel:${PHONE}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 backdrop-blur px-8 py-4 text-base font-semibold text-white hover:bg-white/10 hover:border-amber/40 transition-all duration-300"
          >
            <Phone className="w-5 h-5" /> Call Now
          </a>
        </motion.div>

        <motion.div
          variants={fadeUp}
          custom={5}
          className="mt-10 flex items-center gap-2 text-white/70"
        >
          <div className="flex items-center gap-1 text-amber">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${i < 4 ? "fill-amber" : "fill-amber/40"}`}
              />
            ))}
          </div>
          <span className="text-sm font-medium">
            4.4 on Google · 339+ reviews
          </span>
        </motion.div>
      </motion.div>
    </div>
  </section>
);

const Section = ({ children, ...props }) => (
  <motion.div
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.2 }}
    {...props}
  >
    {children}
  </motion.div>
);

const About = () => (
  <section
    id="about"
    data-testid="about-section"
    className="relative py-24 lg:py-32"
  >
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
      <Section>
        <motion.span
          variants={fadeUp}
          className="text-sm font-bold tracking-[0.3em] uppercase text-amber"
        >
          About
        </motion.span>
        <motion.h2
          variants={fadeUp}
          custom={1}
          className="mt-4 text-4xl sm:text-5xl font-extrabold leading-tight text-white"
        >
          Where Bellandur
          <br />
          <span className="text-amber">unwinds.</span>
        </motion.h2>
        <motion.p
          variants={fadeUp}
          custom={2}
          className="mt-6 text-lg text-white/70 leading-relaxed"
        >
          Tucked inside RMZ Ecoworld, Fifty-50 is the city's tech crowd's
          favourite escape from the desk. We pour seriously good cocktails,
          plate up modern Indian food with a continental twist, and keep the
          mood casual-yet-upscale.
        </motion.p>
        <motion.p
          variants={fadeUp}
          custom={3}
          className="mt-4 text-lg text-white/70 leading-relaxed"
        >
          After-work drinks, corporate lunches, weekend outings — whatever the
          occasion, we've got the vibe. Drinks? Check. Vibes? 100%. Regrets?
          Maybe later.
        </motion.p>
        <motion.div
          variants={fadeUp}
          custom={4}
          className="mt-8 flex flex-wrap gap-3"
        >
          {["After-work drinks", "Corporate lunches", "Weekend outings"].map(
            (t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80"
              >
                {t}
              </span>
            )
          )}
        </motion.div>
      </Section>

      <Section className="relative">
        <motion.div
          variants={fadeUp}
          custom={1}
          className="relative rounded-3xl overflow-hidden"
        >
          <img
            src={IMG.ambience}
            alt="Fifty-50 moody interior"
            className="w-full h-[480px] object-cover"
          />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl" />
        </motion.div>
        <motion.div
          variants={fadeUp}
          custom={3}
          className="absolute -bottom-6 -left-6 hidden sm:block rounded-2xl bg-amber px-6 py-4 shadow-2xl"
        >
          <p className="font-display text-3xl text-[#0c0a09] leading-none">
            12 PM
          </p>
          <p className="text-xs font-semibold text-[#0c0a09]/70 mt-1">
            OPEN EVERY DAY
          </p>
        </motion.div>
      </Section>
    </div>
  </section>
);

const MENU = [
  {
    cat: "Crafted Cocktails",
    icon: Martini,
    desc: "Signature pours, classics & seasonal experiments.",
    img: IMG.cocktails,
  },
  {
    cat: "Spirits & Beers",
    icon: Beer,
    desc: "Premium spirits, draught and bottled brews on tap.",
    img: IMG.ambience,
  },
  {
    cat: "Mocktails",
    icon: GlassWater,
    desc: "Zero-proof, full-flavour refreshers for everyone.",
    img: IMG.cocktails,
  },
  {
    cat: "Modern Indian Bites",
    icon: Sparkles,
    desc: "Reimagined Indian classics, plated to impress.",
    img: IMG.modernIndian,
  },
  {
    cat: "Bar Snacks",
    icon: UtensilsCrossed,
    desc: "The perfect crunchy companions to your drinks.",
    img: IMG.tandoori,
  },
  {
    cat: "Continental Mains",
    icon: Soup,
    desc: "Hearty global plates for the bigger appetites.",
    img: IMG.continental,
  },
];

const Menu = () => (
  <section
    id="menu"
    data-testid="menu-section"
    className="relative py-24 lg:py-32 bg-[#0a0807]"
  >
    <div className="max-w-7xl mx-auto px-6">
      <Section className="max-w-2xl">
        <motion.span
          variants={fadeUp}
          className="text-sm font-bold tracking-[0.3em] uppercase text-amber"
        >
          Menu Highlights
        </motion.span>
        <motion.h2
          variants={fadeUp}
          custom={1}
          className="mt-4 text-4xl sm:text-5xl font-extrabold text-white"
        >
          What we're pouring
          <br />& plating.
        </motion.h2>
      </Section>

      <Section className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {MENU.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.cat}
              variants={fadeUp}
              custom={i}
              data-testid={`menu-card-${i}`}
              className="group relative rounded-3xl overflow-hidden border border-white/10 bg-[#13100e] hover:border-amber/40 transition-all duration-500"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={m.img}
                  alt={m.cat}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#13100e] via-[#13100e]/40 to-transparent" />
                <div className="absolute top-4 left-4 grid place-items-center w-11 h-11 rounded-xl bg-amber/90 backdrop-blur">
                  <Icon className="w-5 h-5 text-[#0c0a09]" />
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-white">{m.cat}</h3>
                <p className="mt-2 text-sm text-white/60 leading-relaxed">
                  {m.desc}
                </p>
              </div>
            </motion.div>
          );
        })}
      </Section>
    </div>
  </section>
);

const REASONS = [
  { icon: Star, title: "4.4 Google Rating", sub: "Loved by 339+ guests" },
  { icon: Martini, title: "Great Cocktails", sub: "Craft drinks done right" },
  {
    icon: UtensilsCrossed,
    title: "Modern Indian & Continental",
    sub: "Food worth coming back for",
  },
  {
    icon: MapPin,
    title: "Inside RMZ Ecoworld",
    sub: "Made for the tech crowd",
  },
  { icon: Clock, title: "Open Daily from 12 PM", sub: "Lunch to late nights" },
  { icon: Wine, title: "The Right Vibe", sub: "Casual yet upscale" },
];

const Why = () => (
  <section
    id="why"
    data-testid="why-section"
    className="relative py-24 lg:py-32"
  >
    <div className="max-w-7xl mx-auto px-6">
      <Section className="text-center max-w-2xl mx-auto">
        <motion.span
          variants={fadeUp}
          className="text-sm font-bold tracking-[0.3em] uppercase text-amber"
        >
          Why Fifty-50?
        </motion.span>
        <motion.h2
          variants={fadeUp}
          custom={1}
          className="mt-4 text-4xl sm:text-5xl font-extrabold text-white"
        >
          Reasons you'll keep
          <br />
          coming back.
        </motion.h2>
      </Section>

      <Section className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {REASONS.map((r, i) => {
          const Icon = r.icon;
          return (
            <motion.div
              key={r.title}
              variants={fadeUp}
              custom={i}
              data-testid={`why-card-${i}`}
              className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-[#13100e] p-6 hover:bg-[#181310] hover:border-amber/30 transition-all duration-400"
            >
              <div className="shrink-0 grid place-items-center w-12 h-12 rounded-xl bg-amber/10 border border-amber/20 group-hover:bg-amber group-hover:scale-110 transition-all duration-300">
                <Icon className="w-5 h-5 text-amber group-hover:text-[#0c0a09] transition-colors" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">{r.title}</h3>
                <p className="mt-1 text-sm text-white/55">{r.sub}</p>
              </div>
            </motion.div>
          );
        })}
      </Section>
    </div>
  </section>
);

const Location = () => (
  <section
    id="location"
    data-testid="location-section"
    className="relative py-24 lg:py-32 bg-[#0a0807]"
  >
    <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-14 items-center">
      <Section>
        <motion.span
          variants={fadeUp}
          className="text-sm font-bold tracking-[0.3em] uppercase text-amber"
        >
          Find Us
        </motion.span>
        <motion.h2
          variants={fadeUp}
          custom={1}
          className="mt-4 text-4xl sm:text-5xl font-extrabold text-white"
        >
          Drop by for
          <br />a drink.
        </motion.h2>

        <motion.div variants={fadeUp} custom={2} className="mt-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="shrink-0 grid place-items-center w-11 h-11 rounded-xl bg-amber/10 border border-amber/20">
              <MapPin className="w-5 h-5 text-amber" />
            </div>
            <div>
              <p className="font-semibold text-white">Address</p>
              <p className="text-white/60 text-sm mt-0.5 leading-relaxed max-w-sm">
                {ADDRESS}
              </p>
            </div>
          </div>

          <a
            href={`tel:${PHONE}`}
            data-testid="location-phone-link"
            className="flex items-start gap-4 group"
          >
            <div className="shrink-0 grid place-items-center w-11 h-11 rounded-xl bg-amber/10 border border-amber/20 group-hover:bg-amber transition-colors">
              <Phone className="w-5 h-5 text-amber group-hover:text-[#0c0a09] transition-colors" />
            </div>
            <div>
              <p className="font-semibold text-white">Call</p>
              <p className="text-white/60 text-sm mt-0.5 group-hover:text-amber transition-colors">
                {PHONE_DISPLAY}
              </p>
            </div>
          </a>

          <div className="flex items-start gap-4">
            <div className="shrink-0 grid place-items-center w-11 h-11 rounded-xl bg-amber/10 border border-amber/20">
              <Clock className="w-5 h-5 text-amber" />
            </div>
            <div>
              <p className="font-semibold text-white">Hours</p>
              <p className="text-white/60 text-sm mt-0.5">
                Open every day · 12 PM onwards
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div variants={fadeUp} custom={3} className="mt-8 flex flex-wrap gap-4">
          <a
            data-testid="location-directions-btn"
            href={MAPS}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-amber px-7 py-3.5 text-sm font-semibold text-[#0c0a09] hover:bg-amber/90 transition-all hover:scale-105"
          >
            <MapPin className="w-4 h-4" /> Get Directions
          </a>
          <a
            data-testid="location-instagram-btn"
            href={INSTA}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-white hover:border-amber/40 hover:text-amber transition-all"
          >
            <Instagram className="w-4 h-4" /> @5050vibes
          </a>
        </motion.div>
      </Section>

      <Section>
        <motion.div
          variants={fadeUp}
          custom={1}
          className="rounded-3xl overflow-hidden border border-white/10 h-[420px]"
        >
          <iframe
            title="Fifty-50 location map"
            data-testid="location-map"
            src="https://www.google.com/maps?q=Fifty+50+RMZ+Ecoworld+Bellandur+Bangalore&output=embed"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(0.3) contrast(1.1)" }}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </Section>
    </div>
  </section>
);

const Follow = () => (
  <section
    id="follow"
    data-testid="follow-section"
    className="relative py-24 overflow-hidden grain"
  >
    <div className="absolute inset-0">
      <img
        src={IMG.cocktails}
        alt="cocktails"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-[#0c0a09]/85" />
    </div>
    <Section className="relative z-10 max-w-3xl mx-auto px-6 text-center">
      <motion.div variants={fadeUp} className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-amber mb-6">
        <Instagram className="w-8 h-8 text-[#0c0a09]" />
      </motion.div>
      <motion.h2
        variants={fadeUp}
        custom={1}
        className="text-4xl sm:text-5xl font-extrabold text-white"
      >
        Follow the vibes
      </motion.h2>
      <motion.p variants={fadeUp} custom={2} className="mt-4 text-lg text-white/70">
        Tag us, find us, see what's pouring tonight on Instagram.
      </motion.p>
      <motion.a
        variants={fadeUp}
        custom={3}
        data-testid="follow-instagram-btn"
        href={INSTA}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-amber px-8 py-4 text-base font-semibold text-[#0c0a09] hover:bg-amber/90 transition-all hover:scale-105"
      >
        <Instagram className="w-5 h-5" /> @5050vibes
      </motion.a>
    </Section>
  </section>
);

const Footer = () => (
  <footer
    data-testid="footer"
    className="border-t border-white/10 bg-[#0a0807] py-14"
  >
    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
      <div>
        <p className="font-display text-3xl text-white">
          FIFTY<span className="text-amber">/</span>50
        </p>
        <p className="mt-3 text-sm text-white/55 max-w-xs">
          Bar & Modern Indian Kitchen. Drinks. Vibes. Good Times.
        </p>
      </div>
      <div>
        <p className="text-sm font-bold tracking-widest uppercase text-amber mb-3">
          Visit
        </p>
        <p className="text-sm text-white/60 leading-relaxed max-w-xs">
          {ADDRESS}
        </p>
      </div>
      <div>
        <p className="text-sm font-bold tracking-widest uppercase text-amber mb-3">
          Reach Us
        </p>
        <a
          href={`tel:${PHONE}`}
          data-testid="footer-phone-link"
          className="block text-sm text-white/60 hover:text-amber transition-colors"
        >
          {PHONE_DISPLAY}
        </a>
        <a
          href={INSTA}
          target="_blank"
          rel="noopener noreferrer"
          data-testid="footer-instagram-link"
          className="mt-2 inline-flex items-center gap-2 text-sm text-white/60 hover:text-amber transition-colors"
        >
          <Instagram className="w-4 h-4" /> @5050vibes
        </a>
        <p className="mt-2 text-sm text-white/60">Open daily · 12 PM onwards</p>
      </div>
    </div>
    <div className="max-w-7xl mx-auto px-6 mt-10 pt-6 border-t border-white/5">
      <p className="text-xs text-white/40">
        © {new Date().getFullYear()} Fifty-50, RMZ Ecoworld, Bellandur,
        Bengaluru. All rights reserved.
      </p>
    </div>
  </footer>
);

export default function Fifty50() {
  return (
    <div className="bg-[#0c0a09]">
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Why />
      <Location />
      <Follow />
      <Footer />
    </div>
  );
}
