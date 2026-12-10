import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { aboutData, type ClientCategory } from "../data/siteData";
import { Link } from "../router";
import BrandLogo from "../components/BrandLogo";
import Icon from "../components/Icons";
import {
  AnimatedCounter,
  EASE_OUT_EXPO,
  Reveal,
  SPRING_SMOOTH,
  StaggerGroup,
  StaggerItem,
} from "../components/Motion";

const clientCategories: readonly ("All" | ClientCategory)[] = [
  "All",
  "Finance & Markets",
  "Retail & Hospitality",
  "Public & Education",
  "Industrial & Logistics",
];

export function AboutPage() {
  const [selectedClientCategory, setSelectedClientCategory] = useState<"All" | ClientCategory>(
    "All"
  );

  useEffect(() => {
    const hash = window.location.hash;
    if (hash === "#clients" || hash === "#team") {
      const targetId = hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        el?.scrollIntoView({ behavior: "smooth" });
      }, 280);
      return () => window.clearTimeout(timer);
    }
  }, []);

  const filteredClients =
    selectedClientCategory === "All"
      ? aboutData.clients
      : aboutData.clients.filter((client) => client.category === selectedClientCategory);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#122e26] px-6 pb-20 pt-36 text-white lg:px-10 lg:pb-28 lg:pt-44">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-75" />
        <div className="pointer-events-none absolute -right-24 top-10 h-96 w-96 rounded-full bg-[#c9f66f]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1320px]">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
              <span className="h-2 w-2 rounded-full bg-[#c9f66f]" />
              About Economic Energy
            </div>
            <h1 className="font-display mt-6 max-w-4xl text-[clamp(2.8rem,5.8vw,5.2rem)] leading-[0.98] tracking-[-0.045em]">
              {aboutData.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">{aboutData.intro}</p>
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-6 border-t border-white/15 pt-10 sm:grid-cols-3">
            <StaggerItem>
              <p className="font-display text-5xl text-[#c9f66f]">
                <AnimatedCounter value={1994} />
              </p>
              <p className="mt-2 text-sm text-white/65">Year Economic Energy was founded</p>
            </StaggerItem>
            <StaggerItem>
              <p className="font-display text-5xl text-[#c9f66f]">
                <AnimatedCounter value={aboutData.yearsExperience} suffix="+" />
              </p>
              <p className="mt-2 text-sm text-white/65">Years advising UK private & public estates</p>
            </StaggerItem>
            <StaggerItem>
              <p className="font-display text-5xl text-[#c9f66f]">FEI</p>
              <p className="mt-2 text-sm text-white/65">Fellow of the Energy Institute leadership</p>
            </StaggerItem>
          </StaggerGroup>
        </div>
      </section>

      {/* Leadership & Team */}
      <section id="team" className="scroll-mt-24 bg-[#f7f8f2] px-6 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Leadership & team</p>
              <h2 className="font-display mt-4 text-4xl leading-[1.06] tracking-[-0.04em] md:text-5xl">
                Senior expertise you work with directly.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#52685f]">
              {aboutData.philosophy}
            </p>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-6 lg:grid-cols-2">
            {aboutData.team.map((member) => {
              const isDark = member.theme === "dark";
              return (
                <StaggerItem key={member.id}>
                  <article
                    className={`relative flex h-full flex-col overflow-hidden rounded-[32px] p-8 transition-transform duration-300 hover:-translate-y-1 md:p-11 ${
                      isDark
                        ? "bg-[#17342b] text-white"
                        : "border border-[#17342b]/12 bg-[#f8faf5] text-[#17342b]"
                    }`}
                  >
                    <div
                      className={`pointer-events-none absolute -bottom-16 -right-16 h-60 w-60 rounded-full border ${
                        isDark ? "border-[#c9f66f]/25" : "border-[#17342b]/10"
                      }`}
                    />
                    <div
                      className={`pointer-events-none absolute -bottom-6 -right-6 h-36 w-36 rounded-full ${
                        isDark ? "bg-[#c9f66f]/12" : "bg-[#c9f66f]/35"
                      }`}
                    />

                    <div className="relative flex items-start justify-between gap-4">
                      {member.photoUrl ? (
                        <img
                          src={member.photoUrl}
                          alt={member.name}
                          className="h-20 w-20 rounded-2xl object-cover shadow-sm"
                        />
                      ) : (
                        <span
                          className={`grid h-20 w-20 shrink-0 place-items-center rounded-2xl font-display text-2xl font-semibold tracking-tight ${
                            isDark
                              ? "bg-[#c9f66f] text-[#17342b]"
                              : "bg-[#17342b] text-[#c9f66f]"
                          }`}
                        >
                          {member.initials}
                        </span>
                      )}
                      <span
                        className={`rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.14em] ${
                          isDark
                            ? "border border-white/15 bg-white/10 text-[#c9f66f]"
                            : "bg-[#eaf0e6] text-[#2d6b55]"
                        }`}
                      >
                        {member.eyebrow}
                      </span>
                    </div>

                    <div className="relative mt-7">
                      <h3 className="font-display text-3xl tracking-[-0.03em] md:text-4xl">
                        {member.name}
                      </h3>
                      <p
                        className={`mt-1.5 text-base font-medium ${
                          isDark ? "text-[#c9f66f]" : "text-[#2d6b55]"
                        }`}
                      >
                        {member.role}
                      </p>

                      <p
                        className={`mt-5 border-t pt-5 text-xs font-medium leading-6 ${
                          isDark
                            ? "border-white/15 text-white/65"
                            : "border-[#17342b]/12 text-[#52685f]"
                        }`}
                      >
                        {member.qualifications}
                      </p>

                      <p
                        className={`mt-4 text-sm leading-7 md:text-base ${
                          isDark ? "text-white/80" : "text-[#355147]"
                        }`}
                      >
                        {member.bio}
                      </p>
                    </div>

                    <div className="relative mt-auto flex flex-wrap gap-2 pt-7">
                      {member.focusAreas.map((area) => (
                        <span
                          key={area}
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            isDark
                              ? "border border-white/15 bg-white/8 text-white/85"
                              : "bg-[#eaf0e6] text-[#17342b]"
                          }`}
                        >
                          {area}
                        </span>
                      ))}
                    </div>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGroup>

          {/* Professional Standing & Chartered Credentials */}
          <div className="mt-20 border-t border-[#17342b]/12 pt-16">
            <Reveal className="max-w-2xl">
              <p className="eyebrow">Professional standing</p>
              <h3 className="font-display mt-3 text-3xl leading-[1.08] tracking-[-0.035em] md:text-4xl">
                Chartered credentials that stand up to auditors and boards.
              </h3>
            </Reveal>

            <StaggerGroup className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {aboutData.credentials.map((cred) => (
                <StaggerItem key={cred.title}>
                  <div className="flex h-full items-start gap-4 rounded-2xl border border-[#17342b]/10 bg-[#f8faf5] p-5 transition-colors hover:border-[#2d6b55]/40">
                    <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#eaf0e6] text-[#17342b]">
                      <Icon name="check" className="h-4 w-4 text-[#2d6b55]" />
                    </span>
                    <div>
                      <h4 className="font-display text-lg font-semibold tracking-[-0.015em]">
                        {cred.title}
                      </h4>
                      <p className="mt-1 text-sm leading-6 text-[#52685f]">{cred.detail}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="bg-[#eaf0e6] px-6 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Our heritage</p>
              <h2 className="font-display mt-4 text-4xl leading-[1.06] tracking-[-0.04em] md:text-5xl">
                Three decades helping organisations use energy wisely.
              </h2>
            </div>
            <div className="inline-flex w-fit items-center rounded-2xl border border-[#17342b]/10 bg-[#f8faf5] px-5 py-3 shadow-xs">
              <BrandLogo variant="on-light" size="lg" />
            </div>
          </Reveal>

          <StaggerGroup className="mt-14 grid gap-4 md:grid-cols-5">
            {aboutData.milestones.map((item) => (
              <StaggerItem key={item.year}>
                <div className="flex h-full flex-col rounded-[24px] bg-[#f8faf5] p-6">
                  <span className="inline-block w-fit rounded-full bg-[#17342b] px-3 py-1 text-xs font-bold text-[#c9f66f]">
                    {item.year}
                  </span>
                  <h3 className="font-display mt-5 text-xl tracking-[-0.02em]">{item.title}</h3>
                  <p className="mt-2.5 text-sm leading-6 text-[#52685f]">{item.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Sectors Served */}
      <section className="bg-[#f7f8f2] px-6 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="eyebrow">Sectors we support</p>
              <h2 className="font-display mt-4 text-4xl leading-[1.06] tracking-[-0.04em] md:text-5xl">
                Private & public experience across the UK.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#52685f]">
              Every building type brings distinct operating hours, comfort demands, and plant
              profiles.
            </p>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {aboutData.sectors.map((sector) => (
              <StaggerItem key={sector.name}>
                <div className="h-full rounded-[24px] border border-[#17342b]/10 bg-[#f8faf5] p-7">
                  <h3 className="font-display text-2xl tracking-[-0.02em]">{sector.name}</h3>
                  <p className="mt-3 text-sm leading-6 text-[#52685f]">{sector.detail}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Organisations We've Worked With */}
      <section id="clients" className="scroll-mt-24 bg-[#eaf0e6]/75 px-6 py-24 lg:px-10 lg:py-28">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="eyebrow">Organisations we've worked with</p>
              <h2 className="font-display mt-4 text-4xl leading-[1.06] tracking-[-0.04em] md:text-5xl">
                Trusted by leading brands, campuses & public institutions.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-[#52685f]">
              Over three decades, John Carden has advised household names and mission-critical
              estates across banking, hospitality, higher education, retail, policing, and
              industry.
            </p>
          </Reveal>

          {/* Interactive Sector Filter Pills */}
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {clientCategories.map((category) => {
                const active = selectedClientCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedClientCategory(category)}
                    className={`relative rounded-full px-4 py-2 text-xs font-semibold transition-colors md:text-sm ${
                      active ? "text-[#17342b]" : "text-[#52685f] hover:text-[#17342b]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="client-sector-pill"
                        transition={SPRING_SMOOTH}
                        className="absolute inset-0 rounded-full bg-[#c9f66f] shadow-xs"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
            <span className="text-xs font-medium text-[#52685f]">
              Showing {filteredClients.length} of {aboutData.clients.length} featured clients
            </span>
          </div>

          {/* Client Roster Grid */}
          <motion.div layout className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredClients.map((client) => (
                <motion.div
                  layout
                  key={client.name}
                  initial={{ opacity: 0, y: 14, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                  className="group flex flex-col justify-between rounded-[24px] border border-[#17342b]/10 bg-[#f8faf5] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#17342b] hover:bg-[#17342b] hover:text-white hover:shadow-[0_20px_50px_rgba(16,40,32,0.14)]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#eaf0e6] font-display text-sm font-bold tracking-tight text-[#17342b] transition-colors group-hover:bg-[#c9f66f]">
                        {client.monogram}
                      </span>
                      <div>
                        <h3 className="font-display text-xl tracking-[-0.02em]">{client.name}</h3>
                        <p className="text-xs text-[#7e9589] group-hover:text-[#c9f66f]/90">
                          {client.sectorLabel}
                        </p>
                      </div>
                    </div>
                  </div>
                  <p className="mt-5 border-t border-[#17342b]/10 pt-4 text-xs leading-6 text-[#52685f] transition-colors group-hover:border-white/15 group-hover:text-white/75">
                    {client.focus}
                  </p>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Representative Client Engagement Spotlights */}
          <Reveal className="mt-16">
            <p className="eyebrow">Representative engagements</p>
            <h3 className="font-display mt-3 text-2xl tracking-[-0.03em] md:text-3xl">
              How we support multi-site & complex estates in practice.
            </h3>
          </Reveal>

          <StaggerGroup className="mt-6 grid gap-4 lg:grid-cols-3">
            {aboutData.clientSpotlights.map((spotlight) => (
              <StaggerItem key={spotlight.sector}>
                <div className="flex h-full flex-col rounded-[26px] border border-[#17342b]/10 bg-[#f8faf5] p-7">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#17342b] px-3 py-1 text-[11px] font-semibold text-[#c9f66f]">
                      {spotlight.outcomeTag}
                    </span>
                    <span className="text-xs font-medium text-[#7e9589]">
                      {spotlight.clientLabel}
                    </span>
                  </div>
                  <h4 className="font-display mt-5 text-xl tracking-[-0.02em]">
                    {spotlight.sector}
                  </h4>
                  <p className="mt-3 text-sm leading-6 text-[#52685f]">
                    <span className="font-semibold text-[#17342b]">Challenge: </span>
                    {spotlight.challenge}
                  </p>
                  <p className="mt-3 border-t border-[#17342b]/10 pt-3 text-sm leading-6 text-[#355147]">
                    <span className="font-semibold text-[#2d6b55]">Delivery: </span>
                    {spotlight.delivery}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </section>

      {/* Independence Charter + CTA */}
      <section className="bg-[#17342b] px-6 py-24 text-white lg:px-10">
        <div className="mx-auto max-w-[1320px]">
          <Reveal className="max-w-2xl">
            <p className="eyebrow !text-[#c9f66f]">Our independence charter</p>
            <h2 className="font-display mt-4 text-4xl leading-[1.06] tracking-[-0.04em] md:text-5xl">
              How we keep advice strictly on your side.
            </h2>
          </Reveal>

          <StaggerGroup className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {aboutData.values.map((val, idx) => (
              <StaggerItem key={val.title}>
                <div className="h-full rounded-[24px] border border-white/12 bg-[#1f4438] p-7">
                  <span className="text-xs font-bold text-[#c9f66f]">0{idx + 1}</span>
                  <h3 className="font-display mt-4 text-2xl">{val.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-white/65">{val.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>

          <Reveal className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[28px] bg-[#c9f66f] p-8 text-[#17342b] md:flex-row md:items-center md:p-12">
            <div>
              <h3 className="font-display text-3xl tracking-[-0.03em] md:text-4xl">
                Speak directly with our team
              </h3>
              <p className="mt-2 text-sm text-[#325044] md:text-base">
                Book a 30-minute discovery call to discuss your estate, compliance, or Net Zero
                goals.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#17342b] px-7 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              <Icon name="calendar" className="h-4 w-4 text-[#c9f66f]" />
              <span>Book a Consultation</span>
              <Icon name="arrow" className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default AboutPage;
