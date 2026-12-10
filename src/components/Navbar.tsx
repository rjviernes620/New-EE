import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { services } from "../data/siteData";
import { Link, useRouter } from "../router";
import BrandLogo from "./BrandLogo";
import Icon from "./Icons";
import { EASE_OUT_EXPO, SPRING_SNAPPY, SPRING_SMOOTH } from "./Motion";

export function Navbar() {
  const { route, pathname } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(true);

  const dropdownWrapperRef = useRef<HTMLDivElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  // Light header background on article reader page when at top
  const isLightTop = route.page === "blog-post";
  const useLightBar = scrolled || isLightTop || mobileOpen;

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus whenever route changes
  useEffect(() => {
    setServicesOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  // Close desktop dropdown on Escape or outside pointer click
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setServicesOpen(false);
        setMobileOpen(false);
      }
    };
    const onPointerDown = (e: MouseEvent) => {
      if (
        dropdownWrapperRef.current &&
        !dropdownWrapperRef.current.contains(e.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onPointerDown);
    };
  }, []);

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handleDropdownEnter = () => {
    clearCloseTimer();
    setServicesOpen(true);
  };

  const handleDropdownLeave = () => {
    clearCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 150);
  };

  const isServicesActive = route.page === "services-index" || route.page === "service";
  const isAboutActive = route.page === "about";
  const isBlogActive = route.page === "blog-index" || route.page === "blog-post";
  const isHomeActive = route.page === "home";

  const navLinkClass = (active: boolean) =>
    `relative px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
      useLightBar
        ? active
          ? "text-[#17342b]"
          : "text-[#425c53] hover:text-[#17342b]"
        : active
          ? "text-white"
          : "text-white/75 hover:text-white"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        useLightBar
          ? "border-b border-[#17342b]/10 bg-[#f7f8f2]/92 shadow-[0_10px_34px_rgba(23,52,43,0.06)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        className="mx-auto flex h-20 max-w-[1400px] items-center justify-between px-6 lg:h-22 lg:px-10"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          className="group flex items-center"
          aria-label="Economic Energy home"
        >
          <BrandLogo variant={useLightBar ? "on-light" : "on-dark"} size="md" />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-2 lg:flex">
          <Link to="/" className={navLinkClass(isHomeActive)}>
            {isHomeActive && (
              <motion.span
                layoutId="desktop-nav-indicator"
                transition={SPRING_SMOOTH}
                className={`absolute inset-0 -z-10 rounded-full ${
                  useLightBar ? "bg-[#eaf0e6]" : "bg-white/12"
                }`}
              />
            )}
            Home
          </Link>

          {/* Services Mega-Menu Trigger */}
          <div
            ref={dropdownWrapperRef}
            className="relative"
            onMouseEnter={handleDropdownEnter}
            onMouseLeave={handleDropdownLeave}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1.5 rounded-full ${navLinkClass(
                isServicesActive
              )}`}
            >
              {isServicesActive && (
                <motion.span
                  layoutId="desktop-nav-indicator"
                  transition={SPRING_SMOOTH}
                  className={`absolute inset-0 -z-10 rounded-full ${
                    useLightBar ? "bg-[#eaf0e6]" : "bg-white/12"
                  }`}
                />
              )}
              <span>Services</span>
              <motion.span
                animate={{ rotate: servicesOpen ? 180 : 0 }}
                transition={SPRING_SNAPPY}
                className="inline-flex"
              >
                <Icon name="chevronDown" className="h-3.5 w-3.5 opacity-80" />
              </motion.span>
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.98 }}
                  transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                  className="absolute left-1/2 top-full pt-3 w-[680px] -translate-x-1/2"
                >
                  <div className="overflow-hidden rounded-[26px] border border-[#17342b]/12 bg-[#f8faf5] p-3 text-[#17342b] shadow-[0_28px_70px_rgba(16,40,32,0.22)]">
                    <div className="grid grid-cols-2 gap-1.5">
                      {services.map((service) => {
                        const active =
                          route.page === "service" && route.slug === service.slug;
                        return (
                          <Link
                            key={service.slug}
                            to={`/services/${service.slug}`}
                            onClick={() => setServicesOpen(false)}
                            className={`group flex items-start gap-3.5 rounded-2xl p-3.5 transition-colors duration-200 ${
                              active
                                ? "bg-[#17342b] text-white"
                                : "hover:bg-[#eaf0e6]"
                            }`}
                          >
                            <span
                              className={`mt-0.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl transition-colors ${
                                active
                                  ? "bg-[#c9f66f] text-[#17342b]"
                                  : "bg-[#e3eddb] text-[#17342b] group-hover:bg-[#c9f66f]"
                              }`}
                            >
                              <Icon name={service.icon} className="h-5 w-5" />
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span
                                  className={`text-[11px] font-bold tracking-wider ${
                                    active ? "text-[#c9f66f]" : "text-[#7e9589]"
                                  }`}
                                >
                                  {service.number}
                                </span>
                                <span className="font-display text-[15px] font-semibold tracking-[-0.02em]">
                                  {service.shortTitle}
                                </span>
                              </div>
                              <p
                                className={`mt-1 text-xs leading-relaxed ${
                                  active ? "text-white/70" : "text-[#52685f]"
                                }`}
                              >
                                {service.navSummary}
                              </p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    <div className="mt-2 flex items-center justify-between rounded-2xl bg-[#eaf0e6]/75 px-4 py-3">
                      <Link
                        to="/services"
                        onClick={() => setServicesOpen(false)}
                        className="group inline-flex items-center gap-2 text-xs font-semibold text-[#17342b] transition-colors hover:text-[#2d6b55]"
                      >
                        Explore all services overview
                        <Icon
                          name="arrow"
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        />
                      </Link>
                      <Link
                        to="/contact"
                        onClick={() => setServicesOpen(false)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#17342b] px-3.5 py-1.5 text-xs font-semibold text-[#c9f66f] transition-transform hover:-translate-y-0.5"
                      >
                        <Icon name="calendar" className="h-3.5 w-3.5" />
                        Book scoping call
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/about" className={navLinkClass(isAboutActive)}>
            {isAboutActive && (
              <motion.span
                layoutId="desktop-nav-indicator"
                transition={SPRING_SMOOTH}
                className={`absolute inset-0 -z-10 rounded-full ${
                  useLightBar ? "bg-[#eaf0e6]" : "bg-white/12"
                }`}
              />
            )}
            About
          </Link>

          <Link to="/blog" className={navLinkClass(isBlogActive)}>
            {isBlogActive && (
              <motion.span
                layoutId="desktop-nav-indicator"
                transition={SPRING_SMOOTH}
                className={`absolute inset-0 -z-10 rounded-full ${
                  useLightBar ? "bg-[#eaf0e6]" : "bg-white/12"
                }`}
              />
            )}
            Blog
          </Link>
        </div>

        {/* Desktop Right CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 rounded-full bg-[#c9f66f] px-5 py-2.5 text-sm font-semibold text-[#17342b] shadow-sm transition-transform duration-200 hover:-translate-y-0.5"
          >
            <Icon name="calendar" className="h-4 w-4" />
            <span>Book a Call</span>
            <Icon
              name="arrow"
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((open) => !open)}
          className={`grid h-11 w-11 place-items-center rounded-full border transition-colors lg:hidden ${
            useLightBar
              ? "border-[#17342b]/20 text-[#17342b]"
              : "border-white/25 text-white"
          }`}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <Icon name={mobileOpen ? "x" : "menu"} />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
            className="max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-[#17342b]/10 bg-[#f7f8f2] px-6 pb-6 pt-3 text-[#17342b] shadow-2xl lg:hidden"
          >
            <Link
              to="/"
              className="flex items-center justify-between border-b border-[#17342b]/10 py-3.5 font-medium"
            >
              <span>Home</span>
              <Icon name="arrow" className="h-4 w-4 text-[#7e9589]" />
            </Link>

            <div className="border-b border-[#17342b]/10 py-3">
              <button
                type="button"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className="flex w-full items-center justify-between py-1 font-medium"
                aria-expanded={mobileServicesOpen}
              >
                <span>Services</span>
                <motion.span
                  animate={{ rotate: mobileServicesOpen ? 180 : 0 }}
                  transition={SPRING_SNAPPY}
                >
                  <Icon name="chevronDown" className="h-4 w-4 text-[#7e9589]" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {mobileServicesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                    className="overflow-hidden"
                  >
                    <div className="mt-2 grid gap-1.5 pl-1">
                      <Link
                        to="/services"
                        className="rounded-xl px-3 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-[#2d6b55] hover:bg-[#eaf0e6]"
                      >
                        All Services Overview →
                      </Link>
                      {services.map((service) => (
                        <Link
                          key={service.slug}
                          to={`/services/${service.slug}`}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 transition-colors hover:bg-[#eaf0e6]"
                        >
                          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#e3eddb] text-[#17342b]">
                            <Icon name={service.icon} className="h-4 w-4" />
                          </span>
                          <div>
                            <p className="text-sm font-medium">{service.shortTitle}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              to="/about"
              className="flex items-center justify-between border-b border-[#17342b]/10 py-3.5 font-medium"
            >
              <span>About</span>
              <Icon name="arrow" className="h-4 w-4 text-[#7e9589]" />
            </Link>

            <Link
              to="/blog"
              className="flex items-center justify-between border-b border-[#17342b]/10 py-3.5 font-medium"
            >
              <span>Blog & Insights</span>
              <Icon name="arrow" className="h-4 w-4 text-[#7e9589]" />
            </Link>

            <Link
              to="/contact"
              className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[#c9f66f] px-5 py-3.5 font-semibold text-[#17342b]"
            >
              <Icon name="calendar" className="h-4 w-4" />
              Book a Consultation
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Navbar;
