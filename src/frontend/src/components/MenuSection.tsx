import { DRINKS, FOOD } from "@/data/yard64";
import type { MenuItem } from "@/types";
import { Utensils, Wine } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Tab = "drinks" | "food";

function MenuCard({ item, index }: { item: MenuItem; index: number }) {
  const isDrink = item.category === "drinks";
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
      className="group relative flex flex-col overflow-hidden rounded-xl border border-border bg-card cursor-default
        hover:border-primary/70 hover:shadow-[0_0_28px_2px_oklch(0.68_0.15_70_/_0.18)] transition-all duration-300"
    >
      {/* Photo */}
      {item.image && (
        <div
          className="relative overflow-hidden"
          style={{ aspectRatio: "16/9" }}
        >
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-all duration-500 group-hover:scale-108 brightness-75 group-hover:brightness-90"
            loading="lazy"
          />
          {/* Overlay gradient */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, oklch(0.12 0 0 / 0.8) 0%, transparent 60%)",
            }}
          />
        </div>
      )}

      {/* Content */}
      <div className="flex flex-col gap-2 p-4">
        {/* Icon + name row */}
        <div className="flex items-start gap-3">
          <span className="mt-0.5 flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
            {isDrink ? (
              <Wine className="h-3.5 w-3.5 text-primary" />
            ) : (
              <Utensils className="h-3.5 w-3.5 text-primary" />
            )}
          </span>
          <h3 className="font-display text-base font-normal leading-snug text-foreground group-hover:text-primary transition-colors duration-200">
            {item.name}
          </h3>
        </div>

        {/* Description */}
        <p className="text-xs leading-relaxed text-muted-foreground line-clamp-2 pl-10">
          {item.description}
        </p>
      </div>

      {/* Left accent border on hover */}
      <div
        className="absolute inset-y-0 left-0 w-0.5 bg-gradient-to-b from-transparent via-primary/70 to-transparent
        opacity-0 group-hover:opacity-100 transition-opacity duration-300"
      />

      {/* Hover bottom accent line */}
      <div
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent
        opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-b-xl"
      />
    </motion.div>
  );
}

export default function MenuSection() {
  const [activeTab, setActiveTab] = useState<Tab>("drinks");

  return (
    <section
      id="menu"
      className="relative bg-background py-20 px-4 overflow-hidden"
      data-ocid="menu-section"
    >
      {/* Subtle ambient glow */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="h-96 w-96 rounded-full bg-primary/5 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.35em] text-accent">
            Signature Drinks &amp; Artisan Food
          </p>
          <h2 className="font-display text-4xl font-medium text-primary sm:text-5xl">
            Curated Selections
          </h2>
          <div className="mx-auto mt-4 h-px w-24 bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        </motion.div>

        {/* Tab Toggle */}
        <div className="mb-10 flex justify-center" data-ocid="menu-tab-group">
          <div className="inline-flex rounded-full border border-border bg-card p-1 gap-1">
            <button
              type="button"
              onClick={() => setActiveTab("drinks")}
              data-ocid="tab-drinks"
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all duration-250
                ${
                  activeTab === "drinks"
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground"
                }`}
            >
              <Wine className="h-4 w-4" />
              Signature Cocktails
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("food")}
              data-ocid="tab-food"
              className={`flex items-center gap-2 rounded-full px-5 py-2 text-sm font-medium transition-all duration-250
                ${
                  activeTab === "food"
                    ? "bg-primary text-primary-foreground shadow-md"
                    : "text-muted-foreground hover:text-foreground"
                }`}
            >
              <Utensils className="h-4 w-4" />
              Popular Dishes
            </button>
          </div>
        </div>

        {/* Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
            className="grid gap-5 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            data-ocid={`menu-grid-${activeTab}`}
          >
            {(activeTab === "drinks" ? DRINKS : FOOD)
              .filter((item) => !!item.image)
              .map((item, i) => (
                <MenuCard key={item.name} item={item} index={i} />
              ))}
          </motion.div>
        </AnimatePresence>

        {/* Footer notice */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="mt-10 text-center text-sm text-muted-foreground"
        >
          Full menu available at the venue
        </motion.p>

        {/* Order Online Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.2 }}
          className="mt-14 rounded-2xl border border-primary/20 overflow-hidden"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.14 0.02 60) 0%, oklch(0.10 0 0) 60%, oklch(0.14 0.02 60) 100%)",
          }}
          data-ocid="menu-order-online-banner"
        >
          {/* Gold top accent line */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent" />

          <div className="px-8 py-10 flex flex-col items-center gap-6 text-center">
            {/* Heading */}
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.4em] text-accent mb-3">
                Craving Yard 64 at Home?
              </p>
              <h3 className="font-display text-3xl sm:text-4xl font-light text-primary">
                ORDER ONLINE
              </h3>
              <div className="mt-3 mx-auto w-20 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent" />
              <p className="mt-3 text-muted-foreground text-sm font-body max-w-sm">
                Get Yard 64 delivered to your doorstep — choose your preferred
                platform
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="https://www.swiggy.com/search?query=yard+64+malad"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="menu-swiggy-btn"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-body font-semibold text-sm tracking-wider uppercase transition-all duration-250 hover:scale-[1.04] hover:shadow-[0_0_20px_4px_rgba(252,128,25,0.25)]"
                style={{
                  background: "oklch(0.6 0.18 40 / 0.1)",
                  border: "1px solid #FC8019",
                  color: "#FC8019",
                }}
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full flex-shrink-0"
                  style={{ background: "rgba(252,128,25,0.15)" }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="#FC8019"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
                  </svg>
                </span>
                Order on Swiggy
              </a>

              <a
                href="https://www.zomato.com/search?q=yard+64+malad+west"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="menu-zomato-btn"
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-body font-semibold text-sm tracking-wider uppercase transition-all duration-250 hover:scale-[1.04] hover:shadow-[0_0_20px_4px_rgba(226,55,68,0.25)]"
                style={{
                  background: "oklch(0.45 0.22 20 / 0.1)",
                  border: "1px solid #E23744",
                  color: "#E23744",
                }}
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full flex-shrink-0"
                  style={{ background: "rgba(226,55,68,0.15)" }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="#E23744"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 5c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 10.5c-2.33 0-4.31-1.46-5.11-3.5h10.22c-.8 2.04-2.78 3.5-5.11 3.5z" />
                  </svg>
                </span>
                Order on Zomato
              </a>
            </div>
          </div>

          {/* Gold bottom accent line */}
          <div className="h-px w-full bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
        </motion.div>
      </div>
    </section>
  );
}
