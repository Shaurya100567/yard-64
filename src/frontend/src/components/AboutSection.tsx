import { Clock, Martini, Music, Sparkles, Users } from "lucide-react";
import { motion } from "motion/react";

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=900&q=85";
const ACCENT_IMAGE =
  "https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=600&q=85";

const stats = [
  { label: "Rating", value: "4.3★", sub: "Google Reviews" },
  { label: "Happy Diners", value: "684+", sub: "And counting" },
  { label: "Est.", value: "2019", sub: "Years of Excellence" },
];

const features = [
  { icon: Music, label: "Live Music & DJ Nights" },
  { icon: Sparkles, label: "Dance Floor" },
  { icon: Martini, label: "Full Bar" },
  { icon: Users, label: "Private Dining" },
  { icon: Clock, label: "Happy Hours Daily" },
];

function GoldDivider() {
  return (
    <div aria-hidden="true" className="flex items-center gap-3 my-8">
      <div
        className="flex-1 h-px"
        style={{
          background:
            "linear-gradient(to right, transparent, oklch(0.68 0.15 70 / 0.45))",
        }}
      />
      <div
        className="w-1.5 h-1.5 rotate-45"
        style={{ background: "oklch(0.68 0.15 70 / 0.7)" }}
      />
      <div
        className="w-2.5 h-2.5 rotate-45 border"
        style={{ borderColor: "oklch(0.68 0.15 70 / 0.5)" }}
      />
      <div
        className="w-1.5 h-1.5 rotate-45"
        style={{ background: "oklch(0.68 0.15 70 / 0.7)" }}
      />
      <div
        className="flex-1 h-px"
        style={{
          background:
            "linear-gradient(to left, transparent, oklch(0.68 0.15 70 / 0.45))",
        }}
      />
    </div>
  );
}

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative py-24 md:py-32 bg-card overflow-hidden"
    >
      {/* Subtle ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, oklch(0.68 0.15 70 / 0.3), transparent)",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8">
        {/* Two-column intro: text + photo */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center mb-20">
          {/* Left: text content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-body text-xs tracking-[0.3em] uppercase text-primary mb-3"
            >
              The Lounge
            </motion.p>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-medium leading-tight tracking-normal uppercase mb-6"
              style={{ color: "oklch(var(--primary))" }}
            >
              Our Story
            </motion.h2>

            <GoldDivider />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="font-body text-base md:text-lg leading-relaxed text-foreground/75 mb-5"
            >
              Nestled on New Link Road in Malad West, Yard 64 is more than a
              restaurant — it's the heartbeat of Mumbai's nightlife. Born from a
              passion for crafting unforgettable evenings, we've curated a space
              where world-class cocktails meet vibrant live performances.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="font-body text-sm md:text-base leading-relaxed text-muted-foreground mb-8"
            >
              From soulful live musicians to legendary DJ sets that keep the
              floor alive till 1:30 AM — Yard 64 is Malad's premier destination
              for those who demand the extraordinary.
            </motion.p>

            {/* Features pills */}
            <div className="flex flex-wrap gap-2.5">
              {features.map((feat, i) => {
                const Icon = feat.icon;
                return (
                  <motion.div
                    key={feat.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.09 }}
                    data-ocid={`about-feature-${i}`}
                    className="flex items-center gap-2 px-4 py-2 rounded-full text-xs font-body tracking-wide transition-smooth hover:scale-105 cursor-default"
                    style={{
                      border: "1px solid oklch(0.65 0.18 45 / 0.35)",
                      background: "oklch(0.16 0.01 45 / 0.4)",
                      color: "oklch(0.85 0.06 70)",
                    }}
                  >
                    <Icon
                      className="w-3.5 h-3.5 flex-shrink-0"
                      style={{ color: "oklch(var(--accent))" }}
                    />
                    {feat.label}
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right: photo collage */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Main photo */}
            <div
              className="gallery-frame w-full overflow-hidden"
              style={{ aspectRatio: "4/3" }}
            >
              <img
                src={ABOUT_IMAGE}
                alt="Yard 64 bar ambiance"
                className="w-full h-full object-cover transition-smooth hover:scale-105"
                loading="lazy"
              />
              {/* Subtle overlay */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, oklch(0.10 0 0 / 0.5) 0%, transparent 50%)",
                }}
              />
            </div>

            {/* Floating accent photo */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.5 }}
              className="absolute -bottom-8 -left-8 w-44 h-44 gallery-frame shadow-elevated"
            >
              <img
                src={ACCENT_IMAGE}
                alt="Crafted cocktail close-up"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </motion.div>

            {/* Gold label overlay */}
            <div
              className="absolute bottom-4 right-4 px-3 py-1.5 rounded-sm text-xs font-mono tracking-widest uppercase"
              style={{
                background: "oklch(0.68 0.15 70 / 0.9)",
                color: "oklch(0.12 0 0)",
              }}
            >
              Est. 2019
            </div>
          </motion.div>
        </div>

        <GoldDivider />

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-14">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              data-ocid={`about-stat-${stat.label.toLowerCase().replace(/\s+/g, "-")}`}
              className="relative flex flex-col items-center text-center p-8 rounded-sm transition-smooth hover:scale-105 cursor-default"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.20 0.01 0) 0%, oklch(0.22 0.02 70 / 0.3) 100%)",
                border: "1px solid oklch(0.68 0.15 70 / 0.25)",
                boxShadow:
                  "0 0 24px oklch(0.68 0.15 70 / 0.08), inset 0 1px 0 oklch(0.68 0.15 70 / 0.15)",
              }}
            >
              {/* Top gold line */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-0.5 rounded-full"
                style={{ background: "oklch(0.68 0.15 70 / 0.6)" }}
              />
              <span
                className="font-display text-4xl font-medium tracking-tight mb-1"
                style={{ color: "oklch(var(--primary))" }}
              >
                {stat.value}
              </span>
              <span className="font-body text-xs tracking-[0.2em] uppercase text-muted-foreground">
                {stat.sub}
              </span>
            </motion.div>
          ))}
        </div>

        {/* Atmosphere tagline */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center font-display text-lg md:text-xl font-light italic mb-2"
          style={{ color: "oklch(0.65 0.18 45 / 0.85)" }}
        >
          "Casual-upscale vibes. Vibrant energy. Always welcoming."
        </motion.p>
        <p className="text-center font-body text-xs tracking-widest uppercase text-muted-foreground">
          Open daily · 4:00 PM – 1:30 AM
        </p>
      </div>
    </section>
  );
}
