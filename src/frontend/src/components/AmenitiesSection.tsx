import { AMENITIES } from "@/data/yard64";
import type { Amenity } from "@/types";
import {
  Armchair,
  Baby,
  Car,
  Clock,
  Disc3,
  Leaf,
  type LucideProps,
  Music,
  PartyPopper,
  Sofa,
  Tv,
  Users,
  UtensilsCrossed,
  Wifi,
  Wind,
  Wine,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import type { ElementType } from "react";

const ICON_MAP: Record<string, ElementType<LucideProps>> = {
  Wine,
  Music,
  Disc3,
  Zap,
  Tv,
  Wifi,
  Car,
  Sofa,
  Armchair,
  UtensilsCrossed,
  Baby,
  Leaf,
  Clock,
  Users,
  Wind,
  PartyPopper,
};

const TAGLINES: Record<string, string> = {
  "Full Bar": "Rare spirits, crafted cocktails",
  "Live Music": "Soulful live acts every weekend",
  "DJ Nights": "Chart-toppers till midnight",
  "Dance Floor": "Lose yourself in the rhythm",
  "Live Sports": "Big screens, bigger moments",
  "Free Wi-Fi": "Stay connected, stay inspired",
  "Free Parking": "Arrive with ease, leave with memories",
  "Booth Seating": "Intimate corners for your crew",
  "Lounge Seating": "Plush comfort, pure luxury",
  "Private Dining": "Exclusive spaces for special occasions",
  "Kid Friendly": "A welcoming space for all ages",
  "Veg & Jain": "Thoughtful menus for every palate",
  "Happy Hours": "Premium pours at joyful prices",
  "Stags Allowed": "All are welcome at Yard 64",
  "Smoking Zone": "Designated spaces to unwind",
  "Birthday Events": "Make your milestone unforgettable",
};

function AmenityCard({ amenity, index }: { amenity: Amenity; index: number }) {
  const Icon = ICON_MAP[amenity.icon] ?? Wine;
  const tagline = TAGLINES[amenity.name] ?? amenity.description;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
      className="group relative flex flex-col min-h-[172px] rounded-xl border border-border/40 bg-card
        cursor-default overflow-hidden
        transition-all duration-400
        hover:border-primary/50
        hover:shadow-[0_0_32px_2px_oklch(0.68_0.15_70_/_0.12),_0_4px_24px_oklch(0.05_0_0_/_0.8)]
        hover:-translate-y-0.5"
      data-ocid={`amenity-card-${amenity.name.toLowerCase().replace(/\s+/g, "-")}`}
    >
      {/* Gold left-edge accent bar */}
      <div
        className="absolute inset-y-0 left-0 w-[3px] rounded-l-xl
          bg-gradient-to-b from-primary/0 via-primary/70 to-primary/0
          opacity-0 group-hover:opacity-100 transition-opacity duration-400"
      />

      {/* Top shimmer line */}
      <div
        className="absolute inset-x-0 top-0 h-px
          bg-gradient-to-r from-transparent via-primary/40 to-transparent
          opacity-0 group-hover:opacity-100 transition-opacity duration-400"
      />

      <div className="relative flex flex-col gap-3 p-5 h-full">
        {/* Icon container */}
        <div
          className="flex h-11 w-11 items-center justify-center rounded-lg
            border border-primary/20 bg-primary/8
            group-hover:border-primary/55 group-hover:bg-primary/15
            transition-all duration-300"
          style={{
            boxShadow: "0 2px 8px oklch(0.05 0 0 / 0.5)",
          }}
        >
          <Icon
            className="h-5 w-5 text-primary transition-transform duration-300
              group-hover:scale-110"
          />
        </div>

        {/* Name */}
        <h3
          className="font-display text-[1.2rem] font-semibold leading-tight tracking-wide
            text-foreground group-hover:text-primary transition-colors duration-300"
        >
          {amenity.name}
        </h3>

        {/* Tagline */}
        <p
          className="mt-auto font-body text-xs leading-snug
            text-muted-foreground group-hover:text-accent/90
            transition-colors duration-300"
        >
          {tagline}
        </p>
      </div>
    </motion.div>
  );
}

export default function AmenitiesSection() {
  return (
    <section
      id="amenities"
      className="relative overflow-hidden py-24 px-4"
      data-ocid="amenities-section"
      style={{
        background:
          "radial-gradient(ellipse 80% 60% at 50% 0%, oklch(0.68 0.15 70 / 0.06) 0%, transparent 70%), oklch(0.14 0 0)",
      }}
    >
      {/* Noise/texture overlay */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E\")",
          backgroundSize: "200px 200px",
        }}
      />

      {/* Decorative ambient glows */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-accent/6 blur-[100px]" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-primary/6 blur-[100px]" />

      <div className="relative mx-auto max-w-6xl">
        {/* ─── Section Header ─── */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-16 text-center"
        >
          {/* Eyebrow */}
          <p className="mb-5 font-mono text-[10px] uppercase tracking-[0.45em] text-accent">
            Premium Luxury Lounge
          </p>

          {/* Flanked title */}
          <div className="flex items-center justify-center gap-5">
            <div className="hidden sm:block h-px w-16 bg-gradient-to-r from-transparent to-primary/60" />
            <h2 className="font-display text-4xl font-semibold tracking-wide text-foreground sm:text-5xl lg:text-6xl whitespace-nowrap">
              The Full Experience
            </h2>
            <div className="hidden sm:block h-px w-16 bg-gradient-to-l from-transparent to-primary/60" />
          </div>

          {/* Gold divider */}
          <div className="mx-auto mt-5 mb-6 flex items-center gap-3 max-w-xs">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-primary/50" />
            <div className="h-1 w-1 rounded-full bg-primary/80" />
            <div className="h-px w-6 bg-primary/70" />
            <div className="h-1.5 w-1.5 rounded-full bg-primary" />
            <div className="h-px w-6 bg-primary/70" />
            <div className="h-1 w-1 rounded-full bg-primary/80" />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-primary/50" />
          </div>

          <p className="font-body text-sm text-muted-foreground max-w-lg mx-auto leading-relaxed">
            Every evening at Yard 64 is crafted for unforgettable moments — from
            premium bar offerings to vibrant live entertainment and beyond.
          </p>
        </motion.div>

        {/* ─── Amenity Cards Grid ─── */}
        <div
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4"
          data-ocid="amenities-grid"
        >
          {AMENITIES.map((amenity, i) => (
            <AmenityCard key={amenity.name} amenity={amenity} index={i} />
          ))}
        </div>

        {/* ─── Bottom Divider ─── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 flex items-center gap-4"
        >
          <div className="h-px flex-1 bg-gradient-to-r from-transparent to-border/50" />
          <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground px-3">
            Yard 64 · Malad West · Mumbai
          </span>
          <div className="h-px flex-1 bg-gradient-to-l from-transparent to-border/50" />
        </motion.div>
      </div>
    </section>
  );
}
