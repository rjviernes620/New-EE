import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { contactData, services } from "../data/siteData";
import { useRouter } from "../router";
import CalendlyEmbedSlot from "../components/CalendlyEmbedSlot";
import Icon from "../components/Icons";
import {
  EASE_OUT_EXPO,
  Reveal,
  SPRING_SMOOTH,
  SmoothAccordion,
} from "../components/Motion";

export function ContactPage() {
  const { searchParams } = useRouter();
  const initialService = searchParams.get("service");

  const [mode, setMode] = useState<"calendly" | "message">("calendly");
  const [submitted, setSubmitted] = useState(false);

  const [name, setName] = useState("");
  const [organisation, setOrganisation] = useState("");
  const [email, setEmail] = useState("");
  const [preferredContact, setPreferredContact] = useState("either");
  const [serviceInterest, setServiceInterest] = useState(initialService || "general");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#122e26] px-6 pb-20 pt-36 text-white lg:px-10 lg:pb-24 lg:pt-44">
        <div className="bg-grid-dark pointer-events-none absolute inset-0 opacity-75" />
        <div className="pointer-events-none absolute -right-24 top-12 h-80 w-80 rounded-full bg-[#c9f66f]/10 blur-3xl" />

        <div className="relative mx-auto max-w-[1320px]">
          <Reveal>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em]">
              <span className="h-2 w-2 rounded-full bg-[#c9f66f]" />
              Contact & consultation booking
            </div>
            <h1 className="font-display mt-6 max-w-4xl text-[clamp(2.8rem,6vw,5.4rem)] leading-[0.98] tracking-[-0.045em]">
              Let's talk <span className="text-[#c9f66f]">energy.</span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/75">
              Book a consultation in our calendar below, send an enquiry, or get in touch directly.
              Both John Carden and Yolanda Danday are individually contactable by email or phone.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Main Split Workspace */}
      <section className="bg-[#f7f8f2] px-6 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto grid max-w-[1320px] gap-10 lg:grid-cols-[1.32fr_0.68fr] lg:gap-12">
          <div>
            {/* Mode Switcher */}
            <div className="mb-6 inline-flex rounded-full border border-[#17342b]/12 bg-[#eaf0e6]/70 p-1.5">
              {(
                [
                  ["calendly", "Book via Calendly", "calendar"],
                  ["message", "Send an Enquiry", "mail"],
                ] as const
              ).map(([key, label, iconName]) => {
                const active = mode === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setMode(key)}
                    className={`relative inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors md:text-sm ${
                      active ? "text-[#17342b]" : "text-[#52685f] hover:text-[#17342b]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="contact-mode-pill"
                        transition={SPRING_SMOOTH}
                        className="absolute inset-0 rounded-full bg-[#c9f66f] shadow-xs"
                      />
                    )}
                    <Icon name={iconName} className="relative z-10 h-4 w-4" />
                    <span className="relative z-10">{label}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              {mode === "calendly" ? (
                <motion.div
                  key="calendly-view"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                >
                  <CalendlyEmbedSlot preselectedService={initialService} />
                </motion.div>
              ) : (
                <motion.div
                  key="message-view"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
                  className="rounded-[28px] border border-[#17342b]/12 bg-[#f8faf5] p-7 shadow-sm md:p-10"
                >
                  {submitted ? (
                    <div className="py-10 text-center">
                      <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-[#c9f66f] text-[#17342b]">
                        <Icon name="check" className="h-7 w-7" />
                      </span>
                      <h2 className="font-display mt-6 text-3xl tracking-[-0.03em]">
                        Enquiry prepared for{" "}
                        {preferredContact === "john"
                          ? "John Carden"
                          : preferredContact === "yolanda"
                            ? "Yolanda Danday"
                            : "John Carden & Yolanda Danday"}
                      </h2>
                      <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#52685f]">
                        Thank you, {name}. Both John and Yolanda are directly contactable—you can
                        reach John at{" "}
                        <a
                          href={`mailto:${contactData.people[0].email}`}
                          className="font-semibold text-[#17342b] underline"
                        >
                          {contactData.people[0].email}
                        </a>{" "}
                        or Yolanda at{" "}
                        <a
                          href={`mailto:${contactData.people[1].email}`}
                          className="font-semibold text-[#17342b] underline"
                        >
                          {contactData.people[1].email}
                        </a>
                        , or book a consultation slot via Calendly.
                      </p>
                      <div className="mt-8 flex flex-wrap justify-center gap-3">
                        <button
                          type="button"
                          onClick={() => setMode("calendly")}
                          className="inline-flex items-center gap-2 rounded-full bg-[#17342b] px-6 py-3 text-sm font-semibold text-[#c9f66f]"
                        >
                          <Icon name="calendar" className="h-4 w-4" />
                          Book a call slot
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setSubmitted(false);
                            setMessage("");
                          }}
                          className="rounded-full border border-[#17342b]/20 px-6 py-3 text-sm font-semibold text-[#17342b]"
                        >
                          Send another note
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-5">
                      <div>
                        <p className="eyebrow">Direct message</p>
                        <h2 className="font-display mt-2 text-3xl tracking-[-0.03em]">
                          Tell us about your sites or deadline.
                        </h2>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block">
                          <span className="text-xs font-semibold text-[#355147]">Full name *</span>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Alex Taylor"
                            className="mt-1.5 w-full rounded-xl border border-[#17342b]/15 bg-white px-4 py-3 text-sm text-[#17342b] focus:border-[#2d6b55] focus:outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs font-semibold text-[#355147]">Organisation</span>
                          <input
                            type="text"
                            value={organisation}
                            onChange={(e) => setOrganisation(e.target.value)}
                            placeholder="Company or public body"
                            className="mt-1.5 w-full rounded-xl border border-[#17342b]/15 bg-white px-4 py-3 text-sm text-[#17342b] focus:border-[#2d6b55] focus:outline-none"
                          />
                        </label>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <label className="block">
                          <span className="text-xs font-semibold text-[#355147]">Work email *</span>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="alex@company.co.uk"
                            className="mt-1.5 w-full rounded-xl border border-[#17342b]/15 bg-white px-4 py-3 text-sm text-[#17342b] focus:border-[#2d6b55] focus:outline-none"
                          />
                        </label>
                        <label className="block">
                          <span className="text-xs font-semibold text-[#355147]">
                            Primary service interest
                          </span>
                          <select
                            value={serviceInterest}
                            onChange={(e) => setServiceInterest(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#17342b]/15 bg-white px-4 py-3 text-sm text-[#17342b] focus:border-[#2d6b55] focus:outline-none"
                          >
                            <option value="general">General Consultancy / Multiple Services</option>
                            {services.map((s) => (
                              <option key={s.slug} value={s.slug}>
                                {s.title}
                              </option>
                            ))}
                          </select>
                        </label>
                      </div>

                      <label className="block">
                        <span className="text-xs font-semibold text-[#355147]">
                          Who would you like to reach?
                        </span>
                        <select
                          value={preferredContact}
                          onChange={(e) => setPreferredContact(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#17342b]/15 bg-white px-4 py-3 text-sm text-[#17342b] focus:border-[#2d6b55] focus:outline-none"
                        >
                          <option value="either">Either / Both (John Carden & Yolanda Danday)</option>
                          <option value="john">John Carden — Principal Energy Consultant</option>
                          <option value="yolanda">
                            Yolanda Danday — Client Operations & Sustainability
                          </option>
                        </select>
                      </label>

                      <label className="block">
                        <span className="text-xs font-semibold text-[#355147]">
                          How can we help?
                        </span>
                        <textarea
                          rows={4}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Share site count, upcoming ESOS/SECR deadlines, or contract renewal dates..."
                          className="mt-1.5 w-full rounded-xl border border-[#17342b]/15 bg-white px-4 py-3 text-sm text-[#17342b] focus:border-[#2d6b55] focus:outline-none"
                        />
                      </label>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-2.5 rounded-full bg-[#17342b] px-7 py-4 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
                      >
                        <span>Send enquiry</span>
                        <Icon name="arrow" className="h-4 w-4 text-[#c9f66f]" />
                      </button>
                    </form>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Side Column: Direct Contact Cards */}
          <div className="space-y-5">
            <Reveal>
              <div className="rounded-[28px] bg-[#17342b] p-7 text-white md:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c9f66f]">
                  Direct contacts
                </p>
                <h2 className="font-display mt-2.5 text-2xl">Reach either of us directly</h2>
                <p className="mt-2 text-xs leading-6 text-white/70">
                  Both John Carden and Yolanda Danday are individually contactable via direct email
                  or telephone for enquiries, site coordination, or project updates.
                </p>

                <div className="mt-6 space-y-5 border-t border-white/15 pt-6">
                  {contactData.people.map((person) => (
                    <div
                      key={person.id}
                      className="rounded-2xl border border-white/12 bg-[#21483b]/70 p-4"
                    >
                      <div className="flex items-center gap-3">
                        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#c9f66f] font-display text-xs font-bold text-[#17342b]">
                          {person.initials}
                        </span>
                        <div className="min-w-0">
                          <h3 className="font-display text-lg leading-tight text-white">
                            {person.name}
                          </h3>
                          <p className="mt-0.5 text-xs text-[#c9f66f]">{person.role}</p>
                        </div>
                      </div>
                      <p className="mt-2.5 text-xs leading-5 text-white/65">{person.focusNote}</p>
                      <div className="mt-3.5 space-y-2 border-t border-white/10 pt-3 text-xs">
                        <a
                          href={`mailto:${person.email}`}
                          className="flex items-center gap-2.5 text-white/85 transition-colors hover:text-[#c9f66f]"
                        >
                          <Icon name="mail" className="h-3.5 w-3.5 shrink-0 text-[#c9f66f]" />
                          <span className="break-all">{person.email}</span>
                        </a>
                        <a
                          href={person.phoneHref}
                          className="flex items-center gap-2.5 text-white/85 transition-colors hover:text-[#c9f66f]"
                        >
                          <Icon name="phone" className="h-3.5 w-3.5 shrink-0 text-[#c9f66f]" />
                          <span>{person.phone}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-start gap-3 text-xs text-white/75">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/10 text-[#c9f66f]">
                    <Icon name="mapPin" className="h-4 w-4" />
                  </span>
                  <span className="pt-1">{contactData.location}</span>
                </div>

                <div className="mt-5 rounded-2xl bg-[#21483b] p-4 text-xs leading-6 text-white/75">
                  <p className="font-semibold text-[#c9f66f]">{contactData.responseSla}</p>
                  <p className="mt-0.5">{contactData.hours}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="rounded-[28px] bg-[#eaf0e6] p-7">
                <p className="eyebrow">What happens on our first call</p>
                <ul className="mt-5 space-y-3.5">
                  {[
                    "Clarify your statutory obligations, sites, or energy contract window.",
                    "Identify quick operational savings before any major spend.",
                    "Agree a fixed, transparent proposal with zero obligation.",
                  ].map((step, idx) => (
                    <li key={step} className="flex items-start gap-3 text-sm leading-6 text-[#355147]">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#17342b] text-[11px] font-bold text-[#c9f66f]">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Pre-Call FAQs */}
      <section className="bg-[#f7f8f2] px-6 pb-24 pt-8 lg:px-10">
        <div className="mx-auto grid max-w-[1320px] gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <p className="eyebrow">Before you book</p>
            <h2 className="font-display mt-4 text-4xl leading-[1.08] tracking-[-0.04em]">
              Frequently asked questions.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <SmoothAccordion items={contactData.faqs} />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

export default ContactPage;
