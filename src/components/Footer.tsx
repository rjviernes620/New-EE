import { contactData, services } from "../data/siteData";
import { Link } from "../router";
import BrandLogo from "./BrandLogo";
import Icon from "./Icons";

export function Footer() {
  return (
    <footer className="bg-[#102820] px-6 pb-12 pt-16 text-white lg:px-10">
      <div className="mx-auto max-w-[1320px]">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.35fr_1fr_0.9fr_1.05fr]">
          <div>
            <Link to="/" className="group inline-flex items-center" aria-label="Economic Energy home">
              <BrandLogo variant="on-dark" size="md" />
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-6 text-white/60">
              Independent UK energy management consultancy established in 1994—helping organisations
              cut waste, master compliance, and deliver credible Net Zero progress.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {["Since 1994", "Chartered Led", "100% Independent"].map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium text-white/75"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c9f66f]">
              Services
            </p>
            <div className="mt-4 grid gap-2.5 text-sm text-white/70">
              {services.map((service) => (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="transition-colors hover:text-[#c9f66f]"
                >
                  {service.shortTitle}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c9f66f]">
              Explore
            </p>
            <div className="mt-4 grid gap-2.5 text-sm text-white/70">
              <Link to="/" className="transition-colors hover:text-white">
                Home
              </Link>
              <Link to="/services" className="transition-colors hover:text-white">
                All Services
              </Link>
              <Link to="/about" className="transition-colors hover:text-white">
                About Us
              </Link>
              <Link to="/blog" className="transition-colors hover:text-white">
                Blog & Insights
              </Link>
              <Link to="/contact" className="transition-colors hover:text-white">
                Contact & Booking
              </Link>
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c9f66f]">
              Get in touch
            </p>
            <p className="mt-4 text-sm font-medium text-white">
              {contactData.director}
            </p>
            <p className="mt-0.5 text-xs text-white/50">
              Chartered Energy Engineer & FEI
            </p>
            <a
              href={`mailto:${contactData.email}`}
              className="mt-4 flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-[#c9f66f]"
            >
              <Icon name="mail" className="h-4 w-4 text-[#c9f66f]" />
              <span>{contactData.email}</span>
            </a>
            <a
              href={contactData.phoneHref}
              className="mt-2.5 flex items-center gap-2 text-sm text-white/75 transition-colors hover:text-[#c9f66f]"
            >
              <Icon name="phone" className="h-4 w-4 text-[#c9f66f]" />
              <span>{contactData.phone}</span>
            </a>
            <Link
              to="/contact"
              className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#c9f66f]/40 bg-[#c9f66f]/10 px-4 py-2 text-xs font-semibold text-[#c9f66f] transition-colors hover:bg-[#c9f66f] hover:text-[#17342b]"
            >
              <Icon name="calendar" className="h-3.5 w-3.5" />
              Schedule via Calendly
            </Link>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Economic Energy (UK) Ltd. All rights reserved.</p>
          <p className="text-white/45">
            Fellow of the Energy Institute • RPEC • EnCo Registered Consultant
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
