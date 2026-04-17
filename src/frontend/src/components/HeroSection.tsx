import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown, Star } from "lucide-react";
import { useEffect, useRef } from "react";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1566417713940-fe7c737a9ef2?w=1920&q=85";

export default function HeroSection() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glowRef.current;
    if (!el) return;
    let frame: number;
    let t = 0;
    const animate = () => {
      t += 0.008;
      const scale = 1 + Math.sin(t) * 0.12;
      const opacity = 0.25 + Math.sin(t * 1.3) * 0.07;
      el.style.transform = `translate(-50%, -50%) scale(${scale})`;
      el.style.opacity = String(opacity);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const scrollToMenu = () => {
    document.getElementById("menu")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Cinematic full-screen photo background */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url('${HERO_IMAGE}')` }}
      />

      {/* Multi-layer dark overlay for text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, oklch(0.08 0 0 / 0.65) 0%, oklch(0.10 0.02 45 / 0.55) 40%, oklch(0.08 0 0 / 0.80) 100%)",
        }}
      />
      {/* Vignette edges */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 80% at 50% 50%, transparent 40%, oklch(0.05 0 0 / 0.7) 100%)",
        }}
      />

      {/* Animated ambient glow */}
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 w-[800px] h-[500px] rounded-full will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse, oklch(0.65 0.18 45 / 0.28) 0%, oklch(0.68 0.15 70 / 0.12) 50%, transparent 75%)",
          transform: "translate(-50%, -50%)",
          opacity: 0.28,
          filter: "blur(50px)",
        }}
      />

      {/* Decorative corner accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-0 w-40 h-40 opacity-30"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.68 0.15 70 / 0.5) 0%, transparent 60%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-40 h-40 opacity-30"
        style={{
          background:
            "linear-gradient(225deg, oklch(0.68 0.15 70 / 0.5) 0%, transparent 60%)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto pt-20 sm:pt-24 lg:pt-28">
        {/* Rating badge */}
        <Badge
          data-ocid="hero-rating-badge"
          className="mb-8 px-4 py-1.5 text-sm font-body tracking-widest uppercase border border-primary/50 bg-primary/15 text-primary hover:bg-primary/20 transition-smooth cursor-default backdrop-blur-sm"
        >
          <Star className="w-3.5 h-3.5 mr-1.5 fill-primary text-primary" />
          4.3 / 5 &nbsp;—&nbsp; 2,800+ Reviews
        </Badge>

        {/* Main heading */}
        <h1
          className="font-display text-[clamp(4.5rem,18vw,12rem)] font-light leading-none tracking-tight uppercase mb-5"
          style={{
            color: "oklch(var(--primary))",
            textShadow: "0 4px 32px oklch(0.68 0.15 70 / 0.4)",
          }}
        >
          Yard 64
        </h1>

        {/* Subheading */}
        <p className="font-display text-[clamp(1.1rem,3vw,1.6rem)] font-light tracking-[0.18em] uppercase text-foreground/90 mb-3">
          Where Mumbai Comes to Unwind
        </p>

        {/* Tagline */}
        <p className="font-body text-sm md:text-base tracking-widest uppercase text-foreground/60 mb-12">
          Malad West's Premier Lounge Bar &amp; Restaurant
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row gap-4 items-center"
          data-ocid="hero-cta-group"
        >
          <Button
            asChild
            size="lg"
            data-ocid="hero-reserve-cta"
            className="min-w-[200px] px-8 py-6 text-sm tracking-[0.18em] uppercase font-body font-semibold rounded-none transition-smooth gold-glow hover:scale-105 active:scale-100"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.68 0.15 70) 0%, oklch(0.62 0.16 55) 100%)",
              color: "oklch(var(--primary-foreground))",
            }}
          >
            <a href="tel:+917977143040">Reserve a Table</a>
          </Button>

          <Button
            variant="outline"
            size="lg"
            onClick={scrollToMenu}
            data-ocid="hero-menu-cta"
            className="min-w-[200px] px-8 py-6 text-sm tracking-[0.18em] uppercase font-body font-semibold rounded-none border-primary/50 text-primary bg-transparent hover:bg-primary/15 hover:border-primary transition-smooth backdrop-blur-sm"
          >
            Explore Menu
          </Button>
        </div>
      </div>

      {/* Golden horizontal rule */}
      <div
        aria-hidden="true"
        className="absolute bottom-16 left-1/2 -translate-x-1/2 w-full max-w-2xl px-6 z-10"
      >
        <div className="relative flex items-center gap-4">
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, oklch(0.68 0.15 70 / 0.6), transparent)",
            }}
          />
          <div
            className="w-2 h-2 rotate-45 border"
            style={{ borderColor: "oklch(0.68 0.15 70 / 0.8)" }}
          />
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(to right, transparent, oklch(0.68 0.15 70 / 0.6), transparent)",
            }}
          />
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        type="button"
        onClick={scrollToAbout}
        aria-label="Scroll to about section"
        data-ocid="hero-scroll-indicator"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-primary/60 hover:text-primary transition-smooth animate-bounce z-10"
      >
        <ChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
}
