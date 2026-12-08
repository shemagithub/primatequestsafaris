import { Link, useLocation } from "wouter";
import { useState, useEffect, useRef, useCallback } from "react";
import { createPortal } from "react-dom";
import { Menu, X, MapPin, Phone, Mail, Instagram, ChevronDown, MessageCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import logoFallback from "@/assets/logo.png";
import { useSite } from "@/context/SiteContext";
import { destinationMegaColumns, inspirationMonthColumns } from "@/data/destinations";
import type { DestinationLink, DestinationRegion } from "@/data/destinations";
import type { InspirationLink, InspirationMonth } from "@/data/inspiration";

type MegaKey = "destinations" | "inspiration" | null;

function digitsOnly(value: string) {
  return value.replace(/[^\d]/g, "");
}

function PhoneChooser({ phone, whatsapp }: { phone: string; whatsapp: string }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });

  const telHref = `tel:${phone.replace(/[^\d+]/g, "")}`;
  const waNumber = digitsOnly(whatsapp || phone);
  const waHref = waNumber
    ? `https://wa.me/${waNumber}?text=${encodeURIComponent("Hello Primate Quest Safaris — I would like to enquire about a safari.")}`
    : "";

  const updateMenuPos = useCallback(() => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    const width = 220;
    const left = Math.min(Math.max(8, rect.left), window.innerWidth - width - 8);
    setMenuPos({ top: rect.bottom + 8, left });
  }, []);

  const toggleOpen = useCallback(() => {
    setOpen((value) => {
      const next = !value;
      if (next) updateMenuPos();
      return next;
    });
  }, [updateMenuPos]);

  useEffect(() => {
    if (!open) return;
    updateMenuPos();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (rootRef.current?.contains(target)) return;
      const menu = document.getElementById("phone-contact-menu");
      if (menu?.contains(target)) return;
      setOpen(false);
    };
    const onReposition = () => updateMenuPos();
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    window.addEventListener("resize", onReposition);
    window.addEventListener("scroll", onReposition, true);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("resize", onReposition);
      window.removeEventListener("scroll", onReposition, true);
    };
  }, [open, updateMenuPos]);

  const menu = (
    <AnimatePresence>
      {open ? (
        <>
          <motion.button
            type="button"
            aria-label="Close phone options"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/35 sm:bg-transparent"
            style={{ zIndex: 199999 }}
            onClick={() => setOpen(false)}
          />
          <motion.div
            id="phone-contact-menu"
            role="menu"
            aria-label="Call or WhatsApp"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            style={{ top: menuPos.top, left: menuPos.left, zIndex: 200000 }}
            className="fixed w-[min(15.5rem,calc(100vw-1rem))] overflow-hidden border border-[#c9a227]/60 bg-[#0f2818] shadow-[0_18px_40px_rgba(0,0,0,0.45)]"
          >
            <a
              href={telHref}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 min-h-12 px-4 py-3 text-sm text-white hover:bg-white/5 active:bg-white/10 transition-colors"
            >
              <Phone size={18} className="text-[#c9a227] shrink-0" />
              <span className="font-medium">Call</span>
            </a>
            {waHref ? (
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex items-center gap-3 min-h-12 px-4 py-3 text-sm text-white hover:bg-white/5 active:bg-white/10 transition-colors border-t border-white/10"
              >
                <MessageCircle size={18} className="text-[#25D366] shrink-0" />
                <span className="font-medium">WhatsApp</span>
              </a>
            ) : null}
          </motion.div>
        </>
      ) : null}
    </AnimatePresence>
  );

  return (
    <div ref={rootRef} className="relative shrink-0 overflow-visible">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls="phone-contact-menu"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          toggleOpen();
        }}
        className="inline-flex items-center gap-1.5 min-h-9 px-1 text-[11px] sm:text-xs font-sans tracking-wide text-[#c9a227] hover:text-white transition-colors"
      >
        <Phone size={13} className="shrink-0" aria-hidden="true" />
        <span className="whitespace-nowrap">{phone}</span>
        <ChevronDown
          size={12}
          className={`shrink-0 opacity-80 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {typeof document !== "undefined" ? createPortal(menu, document.body) : null}
    </div>
  );
}

function ContactTopBar({
  address,
  phone,
  whatsapp,
  email,
  instagram,
}: {
  address: string;
  phone: string;
  whatsapp: string;
  email: string;
  instagram: string;
}) {
  if (!address && !phone && !email && !instagram) return null;

  return (
    <div className="bg-primary text-primary-foreground border-b border-[#c9a227]/70 relative z-[70] overflow-visible">
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between gap-3 min-h-10 py-1.5 pt-[max(0.35rem,env(safe-area-inset-top))] overflow-visible">
        <div className="flex items-center gap-x-4 sm:gap-x-6 min-w-0 overflow-visible">
          {address ? (
            <span className="hidden md:inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-sans tracking-wide text-white/90">
              <MapPin size={13} className="shrink-0 text-[#c9a227]" aria-hidden="true" />
              <span className="truncate max-w-[14rem] sm:max-w-[18rem] md:max-w-none">{address}</span>
            </span>
          ) : null}

          {phone ? <PhoneChooser phone={phone} whatsapp={whatsapp} /> : null}

          {email ? (
            <a
              href={`mailto:${email}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-sans tracking-wide text-white/90 hover:text-[#c9a227] transition-colors"
            >
              <Mail size={13} className="shrink-0 text-[#c9a227]" aria-hidden="true" />
              <span className="truncate max-w-[14rem] sm:max-w-[18rem] md:max-w-none">{email}</span>
            </a>
          ) : null}
        </div>
        {instagram ? (
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Primate Quest Safaris on Instagram"
            className="shrink-0 h-7 w-7 rounded-full border border-white/35 flex items-center justify-center text-white/90 hover:border-[#c9a227] hover:text-[#c9a227] transition-colors"
          >
            <Instagram size={14} />
          </a>
        ) : null}
      </div>
    </div>
  );
}

function NavTextLink({
  href,
  label,
  active,
  onNavigate,
}: {
  href: string;
  label: string;
  active: boolean;
  onNavigate?: () => void;
}) {
  return (
    <Link href={href} onClick={onNavigate}>
      <span
        className={`relative px-3.5 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase cursor-pointer transition-colors inline-flex ${
          active ? "text-[#c9a227]" : "text-primary hover:text-[#c9a227]"
        }`}
      >
        {label}
        <span
          className={`absolute left-3.5 right-3.5 -bottom-0.5 h-px bg-[#c9a227] transition-opacity ${
            active ? "opacity-100" : "opacity-0"
          }`}
        />
      </span>
    </Link>
  );
}

function useMegaNavigate(onClose: () => void) {
  const [, setLocation] = useLocation();
  return useCallback(
    (href: string) => (event: React.MouseEvent) => {
      event.preventDefault();
      event.stopPropagation();
      setLocation(href);
      onClose();
    },
    [onClose, setLocation],
  );
}

function MegaLink({
  href,
  label,
  onClose,
}: {
  href: string;
  label: string;
  onClose: () => void;
}) {
  const go = useMegaNavigate(onClose);
  return (
    <a
      href={href}
      className="block text-[15px] leading-snug text-white/90 hover:text-[#c9a227] hover:underline underline-offset-4 transition-colors cursor-pointer py-0.5"
      onClick={go(href)}
    >
      {label}
    </a>
  );
}

function MegaCta({
  href,
  label,
  onClose,
}: {
  href: string;
  label: string;
  onClose: () => void;
}) {
  const go = useMegaNavigate(onClose);
  return (
    <a
      href={href}
      onClick={go(href)}
      className="inline-flex items-center justify-center border border-white/70 px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-white hover:border-[#c9a227] hover:text-[#c9a227] transition-colors cursor-pointer"
    >
      {label}
    </a>
  );
}

function DestinationsMegaPanel({
  onClose,
  places,
  regions,
}: {
  onClose: () => void;
  places: DestinationLink[];
  regions: DestinationRegion[];
}) {
  const { placesLeft, placesRight, regions: regionCols } = destinationMegaColumns(places, regions);

  return (
    <div className="bg-primary text-white border-t border-[#c9a227]/50 shadow-[0_28px_60px_rgba(12,36,16,0.4)]">
      <div className="container mx-auto px-4 md:px-6 py-10 md:py-12 relative">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-14 gap-y-8 max-w-5xl">
          <ul className="space-y-3.5">
            {placesLeft.map((item) => (
              <li key={item.slug}>
                <MegaLink href={item.href} label={item.name} onClose={onClose} />
              </li>
            ))}
          </ul>
          <ul className="space-y-3.5">
            {placesRight.map((item) => (
              <li key={item.slug}>
                <MegaLink href={item.href} label={item.name} onClose={onClose} />
              </li>
            ))}
          </ul>
          <ul className="space-y-3.5">
            {regionCols.map((region) => (
              <li key={region.slug}>
                <MegaLink
                  href={`/destinations/region/${region.slug}`}
                  label={region.name}
                  onClose={onClose}
                />
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          <MegaCta href="/destinations" label="All destinations A–Z" onClose={onClose} />
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close destinations menu"
          className="absolute bottom-5 right-4 md:bottom-8 md:right-6 h-10 w-10 inline-flex items-center justify-center text-white/70 hover:text-[#c9a227] transition-colors"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}

function InspirationMegaPanel({
  onClose,
  links,
  months,
}: {
  onClose: () => void;
  links: InspirationLink[];
  months: InspirationMonth[];
}) {
  const { left, right } = inspirationMonthColumns(months);

  return (
    <div className="bg-primary text-white border-t border-[#c9a227]/50 shadow-[0_28px_60px_rgba(12,36,16,0.4)]">
      <div className="container mx-auto px-4 md:px-6 py-10 md:py-12 relative">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 lg:gap-x-14 gap-y-8 max-w-5xl">
          <ul className="space-y-3.5">
            {links.map((link) => (
              <li key={`${link.href}-${link.label}`}>
                <MegaLink href={link.href} label={link.label} onClose={onClose} />
              </li>
            ))}
          </ul>
          <ul className="space-y-3.5">
            {left.map((month) => (
              <li key={month.slug}>
                <MegaLink href={`/inspiration/when/${month.slug}`} label={month.name} onClose={onClose} />
              </li>
            ))}
          </ul>
          <ul className="space-y-3.5">
            {right.map((month) => (
              <li key={month.slug}>
                <MegaLink href={`/inspiration/when/${month.slug}`} label={month.name} onClose={onClose} />
              </li>
            ))}
          </ul>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inspiration menu"
          className="absolute bottom-5 right-4 md:bottom-8 md:right-6 h-10 w-10 inline-flex items-center justify-center text-white/70 hover:text-[#c9a227] transition-colors"
        >
          <X size={18} />
        </button>
      </div>
    </div>
  );
}

function MegaTrigger({
  label,
  open,
  active,
  controls,
  onToggle,
}: {
  label: string;
  open: boolean;
  active: boolean;
  controls: string;
  onToggle: () => void;
}) {
  return (
    <div className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        aria-controls={controls}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          onToggle();
        }}
        className={`relative px-3.5 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase inline-flex items-center gap-1.5 transition-colors ${
          active || open ? "text-[#c9a227]" : "text-primary hover:text-[#c9a227]"
        }`}
      >
        {label}
        <ChevronDown
          size={13}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
        <span
          className={`absolute left-3.5 right-3.5 -bottom-0.5 h-px bg-[#c9a227] transition-opacity ${
            active || open ? "opacity-100" : "opacity-0"
          }`}
        />
        {open ? (
          <span
            aria-hidden="true"
            className="absolute left-1/2 top-full -translate-x-1/2 mt-px w-0 h-0 border-l-[8px] border-r-[8px] border-b-[9px] border-l-transparent border-r-transparent border-b-primary z-[70]"
          />
        ) : null}
      </button>
    </div>
  );
}

export default function Navbar() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState<MegaKey>(null);
  const [mobileMega, setMobileMega] = useState<MegaKey>(null);
  const wrapRef = useRef<HTMLElement>(null);

  const {
    settings,
    destinations,
    destinationRegions,
    inspirationLinks,
    inspirationMonths,
  } = useSite();
  const configuredLogo = (settings.logo || "").trim();
  // Prefer API logo, then same-origin public logo (works even if uploads CDN fails on mobile).
  const logoUrl = configuredLogo || "/logo.png";
  const siteName = settings.site_name || "Primate Quest Safaris";
  const [logoSrc, setLogoSrc] = useState(logoUrl);

  useEffect(() => {
    setLogoSrc(logoUrl);
  }, [logoUrl]);

  const handleLogoError = () => {
    setLogoSrc((current) => {
      if (current === logoFallback) return current;
      if (current === "/logo.png") return logoFallback;
      return "/logo.png";
    });
  };

  const address = [settings.address_line1, settings.address_city].filter(Boolean).join(", ");
  const phone = (settings.phone || "").trim();
  const whatsapp = (settings.whatsapp || settings.phone || "").trim();
  const email = (settings.email || "").trim();
  const instagram =
    settings.instagram && settings.instagram !== "#" ? settings.instagram.trim() : "";

  const destinationsActive =
    location === "/destinations" ||
    location.startsWith("/destinations/") ||
    location === "/tours" ||
    location.startsWith("/tours/");
  const inspirationActive = location === "/inspiration" || location.startsWith("/inspiration/");

  const closeMega = useCallback(() => setMegaOpen(null), []);

  const toggleMega = useCallback((key: Exclude<MegaKey, null>) => {
    setMegaOpen((current) => (current === key ? null : key));
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMegaOpen(null);
    setMobileMega(null);
  }, [location]);

  useEffect(() => {
    if (!megaOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeMega();
    };
    const onPointer = (event: MouseEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) closeMega();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onPointer);
    };
  }, [megaOpen, closeMega]);

  const isActive = (href: string) =>
    href === "/" ? location === "/" : location === href || location.startsWith(`${href}/`);

  const { placesLeft, placesRight, regions: megaRegions } = destinationMegaColumns(
    destinations,
    destinationRegions,
  );

  return (
    <header ref={wrapRef} className="fixed top-0 w-full z-[60] shadow-[0_10px_24px_rgba(20,58,24,0.06)]">
      <ContactTopBar
        address={address}
        phone={phone}
        whatsapp={whatsapp}
        email={email}
        instagram={instagram}
      />

      <div
        className={`bg-[#f3eee4]/95 backdrop-blur-md border-b border-[#c9a227]/50 relative ${
          mobileMenuOpen ? "z-[80]" : "z-[70]"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between gap-4 py-3 md:py-3.5">
          <Link href="/">
            <div className="flex items-center cursor-pointer shrink-0 py-0.5" aria-label={siteName}>
              <img
                src={logoSrc}
                alt={siteName}
                onError={handleLogoError}
                className="h-12 w-auto max-h-12 sm:h-14 sm:max-h-14 md:h-[4.75rem] md:max-h-[4.75rem] max-w-[calc(100vw-6.5rem)] sm:max-w-[19rem] md:max-w-[21rem] object-contain object-left shrink-0"
              />
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-0.5" aria-label="Primary">
            <NavTextLink href="/" label="Home" active={isActive("/")} onNavigate={closeMega} />

            <MegaTrigger
              label="Destinations"
              open={megaOpen === "destinations"}
              active={destinationsActive}
              controls="destinations-mega-menu"
              onToggle={() => toggleMega("destinations")}
            />

            <NavTextLink href="/about" label="About" active={isActive("/about")} onNavigate={closeMega} />

            <MegaTrigger
              label="Inspiration"
              open={megaOpen === "inspiration"}
              active={inspirationActive}
              controls="inspiration-mega-menu"
              onToggle={() => toggleMega("inspiration")}
            />

            <NavTextLink href="/gallery" label="Gallery" active={isActive("/gallery")} onNavigate={closeMega} />
            <NavTextLink href="/contact" label="Contact" active={isActive("/contact")} onNavigate={closeMega} />

            <Link href="/contact" onClick={closeMega}>
              <span className="ml-3 px-5 py-2.5 bg-[#c9a227] text-primary text-[11px] font-bold uppercase tracking-[0.16em] cursor-pointer hover:bg-primary hover:text-[#f3eee4] transition-colors inline-flex">
                Book Now
              </span>
            </Link>
          </nav>

          <button
            type="button"
            className="lg:hidden text-primary focus:outline-none z-[70] relative min-h-11 min-w-11 inline-flex items-center justify-center"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        <AnimatePresence>
          {megaOpen ? (
            <motion.div
              key={megaOpen}
              id={megaOpen === "destinations" ? "destinations-mega-menu" : "inspiration-mega-menu"}
              role="region"
              aria-label={megaOpen === "destinations" ? "Destinations menu" : "Inspiration menu"}
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="hidden lg:block absolute left-0 right-0 top-full z-[80] pointer-events-auto"
              onMouseDown={(event) => event.stopPropagation()}
              onClick={(event) => event.stopPropagation()}
            >
              {megaOpen === "destinations" ? (
                <DestinationsMegaPanel
                  onClose={closeMega}
                  places={destinations}
                  regions={destinationRegions}
                />
              ) : (
                <InspirationMegaPanel
                  onClose={closeMega}
                  links={inspirationLinks}
                  months={inspirationMonths}
                />
              )}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {megaOpen ? (
          <motion.button
            type="button"
            aria-label="Dismiss menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="hidden lg:block fixed inset-0 z-[40] bg-black/25 cursor-default"
            onClick={closeMega}
          />
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {mobileMenuOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 w-full h-dvh bg-[#f3eee4] flex flex-col items-center justify-start gap-3 lg:hidden z-[70] px-6 overflow-y-auto pt-36 pb-16"
          >
            <div className="absolute top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 -translate-x-1/2 w-[min(18rem,78vw)]">
              <img
                src={logoSrc}
                alt={siteName}
                onError={handleLogoError}
                className="h-16 sm:h-20 w-full object-contain"
              />
            </div>

            <Link href="/">
              <span
                onClick={() => setMobileMenuOpen(false)}
                className={`text-3xl sm:text-4xl font-serif cursor-pointer min-h-11 inline-flex items-center ${
                  isActive("/") ? "text-[#c9a227]" : "text-primary"
                }`}
              >
                Home
              </span>
            </Link>

            <div className="w-full max-w-sm">
              <button
                type="button"
                onClick={() =>
                  setMobileMega((current) => (current === "destinations" ? null : "destinations"))
                }
                className={`w-full text-3xl sm:text-4xl font-serif min-h-11 inline-flex items-center justify-center gap-2 ${
                  destinationsActive || mobileMega === "destinations" ? "text-[#c9a227]" : "text-primary"
                }`}
              >
                Destinations
                <ChevronDown
                  size={22}
                  className={`transition-transform ${mobileMega === "destinations" ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {mobileMega === "destinations" ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 mb-2 rounded-sm bg-primary text-white px-5 py-5 text-left space-y-3">
                      <p className="font-serif italic text-xl">Most popular</p>
                      <div className="grid grid-cols-1 gap-1">
                        {[...placesLeft, ...placesRight].map((item) => (
                          <Link key={item.slug} href={item.href}>
                            <span
                              onClick={() => setMobileMenuOpen(false)}
                              className="block text-sm text-white/85 hover:text-[#c9a227] cursor-pointer py-1"
                            >
                              {item.name}
                            </span>
                          </Link>
                        ))}
                      </div>
                      <Link href="/destinations">
                        <span
                          onClick={() => setMobileMenuOpen(false)}
                          className="mt-2 inline-flex border border-white/60 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.16em] cursor-pointer"
                        >
                          All destinations A–Z
                        </span>
                      </Link>
                      <p className="pt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#c9a227]">
                        Explore by region
                      </p>
                      {megaRegions.map((region) => (
                        <Link key={region.slug} href={`/destinations/region/${region.slug}`}>
                          <span
                            onClick={() => setMobileMenuOpen(false)}
                            className="block text-sm text-white/85 hover:text-[#c9a227] cursor-pointer py-1"
                          >
                            {region.name}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <Link href="/about">
              <span
                onClick={() => setMobileMenuOpen(false)}
                className={`text-3xl sm:text-4xl font-serif cursor-pointer min-h-11 inline-flex items-center ${
                  isActive("/about") ? "text-[#c9a227]" : "text-primary"
                }`}
              >
                About
              </span>
            </Link>

            <div className="w-full max-w-sm">
              <button
                type="button"
                onClick={() =>
                  setMobileMega((current) => (current === "inspiration" ? null : "inspiration"))
                }
                className={`w-full text-3xl sm:text-4xl font-serif min-h-11 inline-flex items-center justify-center gap-2 ${
                  inspirationActive || mobileMega === "inspiration" ? "text-[#c9a227]" : "text-primary"
                }`}
              >
                Inspiration
                <ChevronDown
                  size={22}
                  className={`transition-transform ${mobileMega === "inspiration" ? "rotate-180" : ""}`}
                />
              </button>
              <AnimatePresence>
                {mobileMega === "inspiration" ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 mb-2 rounded-sm bg-primary text-white px-5 py-5 text-left space-y-3">
                      <p className="font-serif italic text-xl">Inspiration</p>
                      {inspirationLinks.map((link) => (
                        <Link key={`${link.href}-${link.label}`} href={link.href}>
                          <span
                            onClick={() => setMobileMenuOpen(false)}
                            className="block text-sm text-white/85 hover:text-[#c9a227] cursor-pointer py-1"
                          >
                            {link.label}
                          </span>
                        </Link>
                      ))}
                      <p className="pt-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#c9a227]">
                        Ideas by month
                      </p>
                      <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                        {inspirationMonths.map((month) => (
                          <Link key={month.slug} href={`/inspiration/when/${month.slug}`}>
                            <span
                              onClick={() => setMobileMenuOpen(false)}
                              className="block text-sm text-white/80 hover:text-[#c9a227] cursor-pointer py-1"
                            >
                              {month.name}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>

            <Link href="/gallery">
              <span
                onClick={() => setMobileMenuOpen(false)}
                className={`text-3xl sm:text-4xl font-serif cursor-pointer min-h-11 inline-flex items-center ${
                  isActive("/gallery") ? "text-[#c9a227]" : "text-primary"
                }`}
              >
                Gallery
              </span>
            </Link>
            <Link href="/contact">
              <span
                onClick={() => setMobileMenuOpen(false)}
                className={`text-3xl sm:text-4xl font-serif cursor-pointer min-h-11 inline-flex items-center ${
                  isActive("/contact") ? "text-[#c9a227]" : "text-primary"
                }`}
              >
                Contact
              </span>
            </Link>

            <Link href="/contact">
              <span
                onClick={() => setMobileMenuOpen(false)}
                className="mt-4 px-10 py-3.5 bg-[#c9a227] text-primary font-bold uppercase tracking-[0.16em] cursor-pointer text-sm inline-flex"
              >
                Book Now
              </span>
            </Link>

            <div className="mt-6 flex flex-col items-center gap-3 text-sm text-primary/80 font-sans w-full max-w-sm">
              {phone ? (
                <div className="w-full grid grid-cols-2 gap-2">
                  <a
                    href={`tel:${phone.replace(/[^\d+]/g, "")}`}
                    className="min-h-12 inline-flex items-center justify-center gap-2 border border-[#c9a227]/50 bg-primary text-white px-3 text-xs font-bold uppercase tracking-[0.12em]"
                  >
                    <Phone size={15} className="text-[#c9a227]" />
                    Call
                  </a>
                  <a
                    href={`https://wa.me/${digitsOnly(whatsapp || phone)}?text=${encodeURIComponent("Hello Primate Quest Safaris — I would like to enquire about a safari.")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-12 inline-flex items-center justify-center gap-2 border border-[#25D366]/50 bg-[#128C7E] text-white px-3 text-xs font-bold uppercase tracking-[0.12em]"
                  >
                    <MessageCircle size={15} />
                    WhatsApp
                  </a>
                </div>
              ) : null}
              {email ? (
                <a href={`mailto:${email}`} className="inline-flex items-center gap-2 hover:text-[#c9a227]">
                  <Mail size={14} className="text-[#c9a227]" />
                  {email}
                </a>
              ) : null}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
