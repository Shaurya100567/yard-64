import { Button } from "@/components/ui/button";
import { VENUE_INFO } from "@/data/yard64";
import {
  Clock,
  ExternalLink,
  MapPin,
  Navigation,
  Phone,
  Star,
} from "lucide-react";
import { motion } from "motion/react";
import { SiInstagram } from "react-icons/si";

const MAPS_URL =
  "https://www.google.com/maps/search/Yard+64+New+Link+Road+Malad+West+Mumbai";

const EMBED_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3768.0!2d72.837!3d19.186!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sYard+64+Malad+West!5e0!3m2!1sen!2sin!4v1234567890";

const INFO_ROWS = [
  {
    icon: MapPin,
    label: "Address",
    content: VENUE_INFO.address,
    href: MAPS_URL,
    external: true,
  },
  {
    icon: Phone,
    label: "Phone 1",
    content: VENUE_INFO.phones[0],
    href: `tel:${VENUE_INFO.phones[0].replace(/\s/g, "")}`,
    external: false,
  },
  {
    icon: Phone,
    label: "Phone 2",
    content: VENUE_INFO.phones[1],
    href: `tel:${VENUE_INFO.phones[1].replace(/\s/g, "")}`,
    external: false,
  },
  {
    icon: Clock,
    label: "Hours",
    content: `Monday – Sunday | ${VENUE_INFO.hours}`,
    href: null,
    external: false,
  },
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 bg-card overflow-hidden">
      {/* Section heading */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16 px-4"
      >
        <p className="text-accent font-body uppercase tracking-[0.3em] text-sm mb-4">
          Come Visit
        </p>
        <h2 className="font-display text-5xl md:text-6xl font-light text-primary leading-tight">
          Find Us
        </h2>
        <div className="mt-4 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
      </motion.div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Left: Business info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-xl border border-border bg-background p-8 space-y-6"
            data-ocid="contact-info-card"
          >
            <div>
              <h3 className="font-display text-2xl font-medium text-primary mb-1">
                {VENUE_INFO.name}
              </h3>
              <p className="text-muted-foreground text-sm font-body">
                {VENUE_INFO.tagline}
              </p>
            </div>

            {/* Gold accent divider */}
            <div
              className="h-px w-full"
              style={{
                background:
                  "linear-gradient(to right, oklch(0.68 0.15 70 / 0.5), transparent)",
              }}
            />

            <div className="space-y-4">
              {INFO_ROWS.map((row) => {
                const Icon = row.icon;
                const inner = (
                  <div key={row.label} className="flex items-start gap-4 group">
                    <div className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-full border border-primary/30 bg-primary/10 flex items-center justify-center group-hover:border-primary/60 group-hover:bg-primary/20 transition-smooth">
                      <Icon size={16} className="text-primary" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                        {row.label}
                      </p>
                      <p className="text-foreground/90 text-sm leading-snug break-words group-hover:text-primary transition-smooth">
                        {row.content}
                      </p>
                    </div>
                    {row.external && (
                      <ExternalLink
                        size={14}
                        className="flex-shrink-0 mt-1 text-muted-foreground group-hover:text-accent transition-smooth"
                      />
                    )}
                  </div>
                );

                return row.href ? (
                  <a
                    key={row.label}
                    href={row.href}
                    target={row.external ? "_blank" : undefined}
                    rel={row.external ? "noopener noreferrer" : undefined}
                    data-ocid={`contact-row-${row.label.toLowerCase().replace(/\s/g, "-")}`}
                    className="block"
                  >
                    {inner}
                  </a>
                ) : (
                  <div
                    key={row.label}
                    data-ocid={`contact-row-${row.label.toLowerCase().replace(/\s/g, "-")}`}
                  >
                    {inner}
                  </div>
                );
              })}

              {/* Instagram row */}
              <a
                href="https://www.instagram.com/yard64malad"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact-row-instagram"
                className="flex items-start gap-4 group block"
              >
                <div className="mt-0.5 flex-shrink-0 w-9 h-9 rounded-full border border-primary/30 bg-primary/10 flex items-center justify-center group-hover:border-primary/60 group-hover:bg-primary/20 transition-smooth">
                  <SiInstagram size={15} className="text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-0.5">
                    Instagram
                  </p>
                  <p className="text-foreground/90 text-sm group-hover:text-primary transition-smooth">
                    {VENUE_INFO.instagram}
                  </p>
                </div>
                <ExternalLink
                  size={14}
                  className="flex-shrink-0 mt-1 text-muted-foreground group-hover:text-accent transition-smooth"
                />
              </a>
            </div>

            {/* Reserve CTA inside info card */}
            <Button
              asChild
              size="lg"
              data-ocid="contact-reserve-btn"
              className="w-full mt-2 bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-smooth gold-glow font-body font-semibold tracking-wider"
            >
              <a href={`tel:${VENUE_INFO.phones[0].replace(/\s/g, "")}`}>
                <Phone size={16} className="mr-2" />
                Reserve a Table
              </a>
            </Button>
          </motion.div>

          {/* Right: Embedded Google Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="rounded-xl border border-border overflow-hidden relative gallery-frame"
            data-ocid="contact-map"
            style={{ minHeight: "420px" }}
          >
            {/* Real Google Maps embed */}
            <iframe
              title="Yard 64 Location"
              src={EMBED_URL}
              width="100%"
              height="100%"
              style={{
                border: 0,
                position: "absolute",
                inset: 0,
                filter:
                  "invert(90%) hue-rotate(185deg) saturate(0.7) brightness(0.85)",
              }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            {/* Gold overlay frame corners */}
            <div className="pointer-events-none absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-accent rounded-tl-xl" />
            <div className="pointer-events-none absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-accent rounded-tr-xl" />
            <div className="pointer-events-none absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-accent rounded-bl-xl" />
            <div className="pointer-events-none absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-accent rounded-br-xl" />

            {/* Get Directions button overlay */}
            <div className="absolute top-4 right-4 pointer-events-auto">
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact-directions-btn"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-body tracking-wider uppercase transition-smooth gold-glow"
                style={{
                  background: "oklch(0.68 0.15 70 / 0.92)",
                  color: "oklch(0.12 0 0)",
                  fontWeight: 600,
                }}
              >
                <Navigation size={14} />
                Directions
              </a>
            </div>
          </motion.div>
        </div>

        {/* Order Online section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-10 rounded-xl border border-primary/20 bg-background overflow-hidden"
          data-ocid="contact-order-online"
        >
          <div className="flex flex-col sm:flex-row items-center gap-6 p-7">
            {/* Text */}
            <div className="flex-1 text-center sm:text-left">
              <p className="font-mono text-xs uppercase tracking-[0.3em] text-accent mb-1">
                Delivery Available
              </p>
              <h3 className="font-display text-2xl font-medium text-primary">
                Order Online
              </h3>
              <div className="mt-1 w-16 h-px bg-gradient-to-r from-primary/70 to-transparent mx-auto sm:mx-0" />
              <p className="mt-2 text-sm text-muted-foreground font-body">
                Get Yard 64 delivered to your doorstep
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
              <a
                href="https://www.swiggy.com/search?query=yard+64+malad"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact-swiggy-btn"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg font-body font-semibold text-sm tracking-wide transition-all duration-200 hover:scale-[1.03] hover:shadow-lg"
                style={{
                  background: "oklch(0.6 0.18 40 / 0.12)",
                  border: "1px solid oklch(0.6 0.18 40 / 0.5)",
                  color: "#FC8019",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="#FC8019"
                  aria-hidden="true"
                >
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 4.5a7.5 7.5 0 1 1 0 15 7.5 7.5 0 0 1 0-15zm0 2.25a5.25 5.25 0 1 0 0 10.5 5.25 5.25 0 0 0 0-10.5z" />
                </svg>
                Order on Swiggy
              </a>

              <a
                href="https://www.zomato.com/search?q=yard+64+malad+west"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact-zomato-btn"
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-lg font-body font-semibold text-sm tracking-wide transition-all duration-200 hover:scale-[1.03] hover:shadow-lg"
                style={{
                  background: "oklch(0.45 0.22 20 / 0.12)",
                  border: "1px solid oklch(0.45 0.22 20 / 0.5)",
                  color: "#E23744",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="#E23744"
                  aria-hidden="true"
                >
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm.5 6.5c2.76 0 5 2.24 5 5s-2.24 5-5 5-5-2.24-5-5 2.24-5 5-5zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
                </svg>
                Order on Zomato
              </a>
            </div>
          </div>
        </motion.div>

        {/* Rating badge */}
        <div className="flex justify-center">
          <div
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-primary/30 bg-primary/10 text-primary text-sm font-body"
            data-ocid="contact-rating-badge"
          >
            <Star size={14} fill="currentColor" className="text-primary" />
            <span>
              {VENUE_INFO.rating} — Rated Excellent on Zomato &amp; Google
            </span>
            <span className="text-muted-foreground">
              ({VENUE_INFO.ratingCount} reviews)
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
