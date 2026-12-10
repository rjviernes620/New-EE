import { motion } from "motion/react";
import { getServiceBySlug, services } from "../data/siteData";
import { Link } from "../router";
import Icon from "../components/Icons";
import {
  EASE_OUT_EXPO,
  Reveal,
  SPRING_SMOOTH,
  SmoothAccordion,
  StaggerGroup,
  StaggerItem,
} from "../components/Motion";
import ServiceVisual from "../components/ServiceVisuals";

export function ServicesOverviewPage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#122e26] px-6 pb-20 pt-36 text-white lg:px-10 lg:pb-28 lg:pt-44">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-75" />
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#c9f66f]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1320px]">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
              <span className="h-2 w-2 rounded-full bg-[#c9f66f]" />
              Six core disciplines
            </div>
            <h1 className="font-display mt-6 max-w-4xl text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.98] tracking-[-0.045em]">
              Independent energy consultancy,{" "}
              <span className="text-[#c9f66f]">built around your estate.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              From mandatory ESOS and SECR compliance to forensic site appraisals, smarter
              procurement, EnCo workplace culture, and Net Zero roadmaps—every service is delivered
              personally by a Chartered Energy Engineer.
            </p>
          </Reveal>
        </div>
      </section>

      {/* 6 Services Interactive Grid */}
      <section className="bg-[#f7f8f2] px-6 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1320px]">
          <StaggerGroup className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <StaggerItem key={service.slug}>
                <Link
                  to={`/services/${service.slug}`}
                  className="group flex h-full flex-col rounded-[28px] border border-[#17342b]/10 bg-[#f8faf5] p-8 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#17342b] hover:bg-[#17342b] hover:text-white hover:shadow-[0_24px_60px_rgba(16,40,32,0.16)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#7e9589] group-hover:text-[#c9f66f]">
                      {service.number}
                    </span>
                    <span className="grid h-13 w-13 place-items-center rounded-2xl bg-[#eaf0e6] text-[#17342b] transition-colors group-hover:bg-[#c9f66f]">
                      <Icon name={service.icon} className="h-6 w-6" />
                    </span>
                  </div>

                  <div className="mt-8">
                    <h2 className="font-display text-3xl tracking-[-0.03em]">{service.title}</h2>
                    <p className="mt-3 leading-7 text-[#52685f] transition-colors group-hover:text-white/70">
                      {service.navSummary}
                    </p>
                  </div>

                  <div className="mt-auto pt-8">
                    <div className="mb-5 flex items-center gap-3 border-t border-[#17342b]/10 pt-4 text-xs group-hover:border-white/15">
                      <span className="rounded-full bg-[#eaf0e6] px-3 py-1 font-semibold text-[#17342b] group-hover:bg-white/10 group-hover:text-[#c9f66f]">
                        {service.primaryMetric.value}
                      </span>
                      <span className="text-[#52685f] group-hover:text-white/65">
                        {service.primaryMetric.label}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold">
                      Explore {service.shortTitle}
                      <Icon
                        name="arrow"
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Integrated Pathway */}
      <section className="bg-[#eaf0e6] px-6 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="max-w-2xl">
            <p className="eyebrow">Connected methodology</p>
            <h2 className="font-display mt-4 text-4xl leading-[1.06] tracking-[-0.04em] md:text-5xl">
              How our services reinforce each other.
            </h2>
            <p className="mt-4 leading-7 text-[#52685f]">
              Clean meter data shouldn't sit in silos. We structure your reporting so compliance,
              procurement, and technical savings feed one continuous commercial plan.
            </p>
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-4 md:grid-cols-4">
            {[
              ["01", "Measure & Comply", "SECR & ESOS establish an audit-grade energy baseline."],
              ["02", "Eliminate Waste", "Site Appraisals & BMS tuning cut immediate kWh demand."],
              ["03", "Buy & Engage", "Procurement & EnCo align tariffs and workplace culture."],
              ["04", "Decarbonise", "Net Zero Strategies sequence capex for lasting ROI."],
            ].map(([num, title, desc]) => (
              <StaggerItem key={num}>
                <div className="h-full rounded-[24px] bg-[#f8faf5] p-7">
                  <span className="text-xs font-bold tracking-[0.16em] text-[#2d6b55]">
                    PHASE {num}
                  </span>
                  <h3 className="font-display mt-3 text-2xl tracking-[-0.02em]">{title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#52685f]">{desc}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#f7f8f2] px-4 py-12 md:px-6">
        <Reveal>
          <div className="mx-auto max-w-[1320px] rounded-[32px] bg-[#c9f66f] px-8 py-16 text-center text-[#17342b] md:px-14 md:py-20">
            <p className="text-xs font-bold uppercase tracking-[0.18em]">Not sure where to begin?</p>
            <h2 className="font-display mx-auto mt-4 max-w-3xl text-4xl leading-[1.02] tracking-[-0.04em] md:text-6xl">
              Let's map your next step in 30 minutes.
            </h2>
            <Link
              to="/contact"
              className="mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#17342b] px-7 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              <Icon name="calendar" className="h-4 w-4 text-[#c9f66f]" />
              Book a discovery call
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

export function ServiceDetailPage({ slug }: { slug: string }) {
  const service = getServiceBySlug(slug) ?? services[0];
  const currentIndex = services.findIndex((s) => s.slug === service.slug);
  const otherServices = [
    services[(currentIndex + 1) % services.length],
    services[(currentIndex + 2) % services.length],
  ];

  return (
    <div>
      {/* Dark Emerald Hero */}
      <section className="relative overflow-hidden bg-[#122e26] px-6 pb-20 pt-32 text-white lg:px-10 lg:pb-24 lg:pt-40">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-75" />
        <div className="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-[#2d6b55]/30 blur-3xl" />

        <div className="relative mx-auto max-w-[1320px]">
          <div className="mb-8 flex flex-wrap items-center gap-2 text-xs text-white/60">
            <Link to="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link to="/services" className="hover:text-white">
              Services
            </Link>
            <span>/</span>
            <span className="text-[#c9f66f]">{service.title}</span>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
            <motion.div
              key={service.slug}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
            >
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
                <Icon name={service.icon} className="h-3.5 w-3.5 text-[#c9f66f]" />
                <span>Service {service.number}</span>
              </div>

              <h1 className="font-display mt-6 text-[clamp(2.8rem,5.5vw,5rem)] leading-[0.98] tracking-[-0.045em]">
                {service.title}
              </h1>
              <p className="mt-3 text-lg font-medium text-[#c9f66f] md:text-xl">
                {service.tagline}
              </p>
              <p className="mt-5 max-w-xl text-base leading-8 text-white/75 md:text-lg">
                {service.heroDescription}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link
                  to={`/contact?service=${service.slug}`}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#c9f66f] px-7 py-4 text-sm font-semibold text-[#17342b] transition-transform hover:-translate-y-0.5"
                >
                  <Icon name="calendar" className="h-4 w-4" />
                  <span>Book a {service.shortTitle} call</span>
                  <Icon
                    name="arrow"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  />
                </Link>
                <a
                  href="#process"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                >
                  See how we deliver
                </a>
              </div>

              <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/15 pt-6 sm:max-w-md">
                <div>
                  <p className="font-display text-2xl text-[#c9f66f]">
                    {service.primaryMetric.value}
                  </p>
                  <p className="mt-1 text-xs text-white/60">{service.primaryMetric.label}</p>
                </div>
                <div>
                  <p className="font-display text-2xl text-[#c9f66f]">
                    {service.secondaryMetric.value}
                  </p>
                  <p className="mt-1 text-xs text-white/60">{service.secondaryMetric.label}</p>
                </div>
              </div>
            </motion.div>

            <ServiceVisual key={`vis-${service.slug}`} slug={service.slug} />
          </div>
        </div>
      </section>

      {/* Quick Service Switcher Strip */}
      <div className="border-b border-[#17342b]/10 bg-[#f8faf5] px-6 py-4 lg:px-10">
        <div className="mx-auto flex max-w-[1320px] items-center gap-2 overflow-x-auto pb-1 sm:pb-0">
          <span className="mr-2 shrink-0 text-xs font-bold uppercase tracking-[0.14em] text-[#7e9589]">
            Switch service:
          </span>
          {services.map((item) => {
            const active = item.slug === service.slug;
            return (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className={`relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active ? "text-[#17342b]" : "text-[#52685f] hover:text-[#17342b]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="service-switcher-pill"
                    transition={SPRING_SMOOTH}
                    className="absolute inset-0 rounded-full bg-[#c9f66f]"
                  />
                )}
                <span className="relative z-10">{item.shortTitle}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Who It's For + Outcomes */}
      <section className="bg-[#f7f8f2] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Who this service supports</p>
            <h2 className="font-display mt-4 text-4xl leading-[1.08] tracking-[-0.04em] md:text-5xl">
              Built for organisations that value practical precision.
            </h2>
            <ul className="mt-8 space-y-4">
              {service.whoItIsFor.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3.5 rounded-2xl border border-[#17342b]/10 bg-[#f8faf5] p-4"
                >
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#c9f66f] text-[#17342b]">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm leading-6 text-[#355147] md:text-base">{point}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-[28px] bg-[#eaf0e6] p-8 md:p-10">
              <p className="eyebrow">Expected commercial impact</p>
              <div className="mt-8 divide-y divide-[#17342b]/15">
                {service.outcomes.map((outcome) => (
                  <div key={outcome.label} className="py-6 first:pt-0 last:pb-0">
                    <p className="font-display text-4xl tracking-[-0.04em] text-[#17342b] md:text-5xl">
                      {outcome.stat}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-[#52685f]">{outcome.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Deliverables Bento */}
      <section className="bg-[#eaf0e6] px-6 py-20 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">What you receive</p>
              <h2 className="font-display mt-4 text-4xl leading-[1.06] tracking-[-0.04em] md:text-5xl">
                Clear deliverables, zero fluff.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#52685f] md:text-base">
              Every {service.shortTitle} engagement is tailored to your buildings, metering, and
              board timeline.
            </p>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-4 md:grid-cols-2">
            {service.deliverables.map((item, idx) => (
              <StaggerItem key={item.title}>
                <div className="flex h-full flex-col justify-between rounded-[26px] bg-[#f8faf5] p-8 transition-transform duration-300 hover:-translate-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold tracking-[0.16em] text-[#7e9589]">
                      DELIVERABLE 0{idx + 1}
                    </span>
                    <span className="h-2.5 w-2.5 rounded-full bg-[#c9f66f]" />
                  </div>
                  <div className="mt-6">
                    <h3 className="font-display text-2xl tracking-[-0.025em]">{item.title}</h3>
                    <p className="mt-3 leading-7 text-[#52685f]">{item.description}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Delivery Process */}
      <section id="process" className="bg-[#17342b] px-6 py-20 text-white lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="max-w-2xl">
            <p className="eyebrow !text-[#c9f66f]">How we deliver</p>
            <h2 className="font-display mt-4 text-4xl leading-[1.05] tracking-[-0.04em] md:text-5xl">
              From initial scoping to verifiable outcomes.
            </h2>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((step) => (
              <StaggerItem key={step.step}>
                <div className="flex h-full flex-col rounded-[24px] border border-white/12 bg-[#1f4438] p-7">
                  <span className="font-display text-3xl text-[#c9f66f]">{step.step}</span>
                  <h3 className="font-display mt-5 text-xl tracking-[-0.02em]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/65">{step.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Service FAQs */}
      <section className="bg-[#f7f8f2] px-6 py-20 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow">Common questions</p>
            <h2 className="font-display mt-4 text-4xl leading-[1.08] tracking-[-0.04em]">
              {service.shortTitle} FAQs.
            </h2>
            <p className="mt-4 text-sm leading-7 text-[#52685f]">
              Have a specific site setup or deadline? Book a 30-minute scoping slot directly with
              John Carden.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <SmoothAccordion items={service.faqs} />
          </Reveal>
        </div>
      </section>

      {/* Related Services + Final CTA */}
      <section className="bg-[#f7f8f2] px-6 pb-20 lg:px-10">
        <div className="mx-auto max-w-[1320px]">
          <p className="eyebrow">Continue exploring</p>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {otherServices.map((other) => (
              <Link
                key={other.slug}
                to={`/services/${other.slug}`}
                className="group flex items-center justify-between rounded-[24px] border border-[#17342b]/10 bg-[#eaf0e6]/70 p-7 transition-all duration-300 hover:bg-[#17342b] hover:text-white"
              >
                <div>
                  <span className="text-xs font-bold tracking-[0.14em] text-[#7e9589] group-hover:text-[#c9f66f]">
                    {other.number} • NEXT SERVICE
                  </span>
                  <h3 className="font-display mt-2 text-2xl tracking-[-0.03em]">{other.title}</h3>
                  <p className="mt-1 text-sm text-[#52685f] group-hover:text-white/70">
                    {other.navSummary}
                  </p>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white text-[#17342b] transition-transform group-hover:translate-x-1 group-hover:bg-[#c9f66f]">
                  <Icon name="arrow" className="h-5 w-5" />
                </span>
              </Link>
            ))}
          </div>

          <Reveal className="mt-8">
            <div className="rounded-[32px] bg-[#c9f66f] px-8 py-14 text-center text-[#17342b] md:px-14 md:py-18">
              <h2 className="font-display mx-auto max-w-3xl text-4xl leading-[1.02] tracking-[-0.04em] md:text-6xl">
                Ready to move forward with {service.shortTitle}?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#325044] md:text-base">
                Schedule a direct consultation with John Carden or send over your portfolio details
                for a tailored scope.
              </p>
              <Link
                to={`/contact?service=${service.slug}`}
                className="mt-7 inline-flex items-center gap-2.5 rounded-full bg-[#17342b] px-7 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
              >
                <Icon name="calendar" className="h-4 w-4 text-[#c9f66f]" />
                Schedule via Calendly
                <Icon name="arrow" className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default ServiceDetailPage;
