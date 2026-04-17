import { VENUE_INFO } from "@/data/yard64";
import { Clock, MapPin, Phone } from "lucide-react";
import { SiInstagram } from "react-icons/si";

const QUICK_LINKS = [
  { label: "The Lounge", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Amenities", href: "#amenities" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
];

function scrollTo(id: string) {
  document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
}

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      id="footer"
      className="bg-background border-t-0 relative"
      data-ocid="footer"
    >
      {/* Gold accent line */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Three-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Column 1: Brand */}
          <div className="space-y-5">
            <div>
              <h3 className="font-display text-4xl font-light text-primary tracking-tight">
                {VENUE_INFO.name}
              </h3>
              <p className="mt-2 text-muted-foreground text-sm font-body leading-relaxed">
                {VENUE_INFO.tagline}
              </p>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/yard64malad"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Yard 64 on Instagram"
                data-ocid="footer-instagram-link"
                className="w-9 h-9 rounded-full border border-primary/30 bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                <SiInstagram size={16} />
              </a>
              <a
                href={`tel:${VENUE_INFO.phones[0].replace(/\s/g, "")}`}
                aria-label={`Call ${VENUE_INFO.phones[0]}`}
                data-ocid="footer-phone-link-1"
                className="w-9 h-9 rounded-full border border-primary/30 bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                <Phone size={15} />
              </a>
              <a
                href={`tel:${VENUE_INFO.phones[1].replace(/\s/g, "")}`}
                aria-label={`Call ${VENUE_INFO.phones[1]}`}
                data-ocid="footer-phone-link-2"
                className="w-9 h-9 rounded-full border border-primary/30 bg-primary/10 flex items-center justify-center text-primary hover:bg-primary hover:text-primary-foreground transition-smooth"
              >
                <Phone size={15} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h4 className="font-display text-lg font-medium text-primary mb-5 tracking-wide">
              Quick Links
            </h4>
            <nav className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => scrollTo(link.href)}
                  data-ocid={`footer-nav-${link.label.toLowerCase().replace(/\s/g, "-")}`}
                  className="block text-muted-foreground hover:text-primary transition-smooth text-sm font-body text-left w-full"
                >
                  <span className="mr-2 text-primary/40">—</span>
                  {link.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Column 3: Info */}
          <div>
            <h4 className="font-display text-lg font-medium text-primary mb-5 tracking-wide">
              Venue Info
            </h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin
                  size={15}
                  className="text-accent mt-0.5 flex-shrink-0"
                />
                <p className="text-muted-foreground text-sm font-body leading-relaxed">
                  {VENUE_INFO.address}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={15} className="text-accent mt-0.5 flex-shrink-0" />
                <p className="text-muted-foreground text-sm font-body">
                  {VENUE_INFO.hours}
                </p>
              </div>
              <div className="flex items-start gap-3">
                <Phone size={15} className="text-accent mt-0.5 flex-shrink-0" />
                <div className="space-y-1">
                  {VENUE_INFO.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, "")}`}
                      className="block text-muted-foreground hover:text-primary transition-smooth text-sm"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-border mb-8" />

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground font-body">
          <p>© {year} Yard 64. All rights reserved.</p>
          <p>
            Built with love using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-accent transition-smooth"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
