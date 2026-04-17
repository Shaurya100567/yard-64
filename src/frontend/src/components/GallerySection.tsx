import { GALLERY_ITEMS } from "@/data/yard64";
import { motion } from "motion/react";

// Span configs for a premium asymmetric masonry-like grid (7 items)
const SPAN_CLASSES = [
  "col-span-2 row-span-2", // 1: large — The Lounge
  "col-span-1 row-span-1", // 2: small — Signature Cocktails
  "col-span-1 row-span-2", // 3: tall — DJ Set
  "col-span-1 row-span-1", // 4: small — Bar Counter
  "col-span-1 row-span-1", // 5: small — Private Booth
  "col-span-1 row-span-1", // 6: small — Dance Floor
  "col-span-1 row-span-1", // 7: small — Premium Dining
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-24 bg-background overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-accent font-body uppercase tracking-[0.3em] text-sm mb-4">
            Visual Diary
          </p>
          <h2 className="font-display text-5xl md:text-6xl font-light text-primary leading-tight">
            The Atmosphere
          </h2>
          <div className="mt-4 mx-auto w-24 h-px bg-gradient-to-r from-transparent via-primary to-transparent" />
          <p className="mt-4 text-muted-foreground text-sm font-body max-w-sm mx-auto">
            A glimpse into the world of Yard 64 — where every evening is a story
          </p>
        </motion.div>

        {/* Premium masonry-style gallery grid */}
        <div className="grid grid-cols-4 grid-rows-[200px_200px_200px] gap-3 md:gap-4">
          {GALLERY_ITEMS.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.07 }}
              data-ocid={`gallery-tile-${item.id}`}
              className={`group relative overflow-hidden rounded-lg gallery-frame cursor-pointer ${SPAN_CLASSES[index] ?? "col-span-1 row-span-1"}`}
            >
              {/* Photo */}
              <img
                src={item.src ?? ""}
                alt={item.label}
                className="absolute inset-0 w-full h-full object-cover transition-all duration-700 group-hover:scale-110 brightness-80 group-hover:brightness-95"
                loading="lazy"
              />

              {/* Dark overlay gradient */}
              <div
                className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-60"
                style={{
                  background:
                    "linear-gradient(to top, oklch(0.08 0 0 / 0.75) 0%, transparent 60%)",
                }}
              />

              {/* Hover gold frame glow */}
              <div className="absolute inset-0 ring-0 group-hover:ring-2 group-hover:ring-accent/70 rounded-lg transition-all duration-400 pointer-events-none" />

              {/* Top shimmer line on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

              {/* Label */}
              <div className="absolute bottom-0 left-0 right-0 p-3 md:p-4 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                <span className="font-display text-xs md:text-sm font-light text-foreground/80 group-hover:text-primary transition-colors duration-200 tracking-wider uppercase">
                  {item.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Instagram follow note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-10 text-muted-foreground text-sm font-body"
        >
          Follow us on{" "}
          <a
            href="https://www.instagram.com/yard64malad"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent hover:text-primary transition-smooth underline underline-offset-4"
            data-ocid="gallery-instagram-link"
          >
            @yard64malad
          </a>{" "}
          for the latest from the lounge
        </motion.p>
      </div>
    </section>
  );
}
