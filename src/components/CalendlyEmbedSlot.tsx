import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { contactData } from "../data/siteData";
import Icon from "./Icons";
import { SPRING_SMOOTH } from "./Motion";

/**
 * CALENDLY INTEGRATION HOOK
 * -------------------------
 * Paste your Calendly scheduling URL below (e.g., "https://calendly.com/economic-energy/30min")
 * or pass `calendlyUrl` as a prop to <CalendlyEmbedSlot />.
 * Once set, this component automatically loads Calendly's inline widget script and mounts
 * the live booking calendar inside `#calendly-inline-widget`.
 */
export const CALENDLY_URL = "";

const previewDays = [
  { day: "Tue", date: "15 Dec", slots: ["09:30", "11:00", "14:30"] },
  { day: "Wed", date: "16 Dec", slots: ["10:00", "13:30", "16:00"] },
  { day: "Thu", date: "17 Dec", slots: ["09:00", "11:30", "15:00"] },
];

function mapServiceToSessionId(serviceSlug?: string | null): string {
  if (!serviceSlug) return "discovery";
  if (serviceSlug === "esos" || serviceSlug === "secr") return "compliance";
  if (serviceSlug === "net-zero" || serviceSlug === "site-audits" || serviceSlug === "enco") {
    return "net-zero";
  }
  return "discovery";
}

export function CalendlyEmbedSlot({
  calendlyUrl,
  preselectedService,
}: {
  calendlyUrl?: string;
  preselectedService?: string | null;
}) {
  const activeUrl = (calendlyUrl ?? CALENDLY_URL).trim();

  const [selectedSession, setSelectedSession] = useState<string>(() =>
    mapServiceToSessionId(preselectedService)
  );
  const [selectedDayIdx, setSelectedDayIdx] = useState(0);
  const [selectedSlot, setSelectedSlot] = useState("11:00");

  useEffect(() => {
    setSelectedSession(mapServiceToSessionId(preselectedService));
  }, [preselectedService]);

  useEffect(() => {
    if (!activeUrl) return;
    const scriptId = "calendly-widget-script";
    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://assets.calendly.com/assets/external/widget.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, [activeUrl]);

  // Live Calendly Embed Mode (active once CALENDLY_URL or calendlyUrl prop is provided)
  if (activeUrl) {
    return (
      <div className="overflow-hidden rounded-[28px] border border-[#17342b]/12 bg-white shadow-sm">
        <div
          id="calendly-inline-widget"
          className="calendly-inline-widget w-full min-h-[660px]"
          data-url={activeUrl}
          style={{ minWidth: "300px", height: "660px" }}
        />
      </div>
    );
  }

  // Interactive Visual Placeholder Preview until live Calendly URL is connected
  const activeType =
    contactData.consultationTypes.find((c) => c.id === selectedSession) ??
    contactData.consultationTypes[0];
  const currentDay = previewDays[selectedDayIdx];

  return (
    <div
      id="calendly-inline-widget"
      className="overflow-hidden rounded-[28px] border border-[#17342b]/12 bg-[#f8faf5] shadow-[0_20px_60px_rgba(16,40,32,0.08)]"
    >
      {/* Top Booking Header */}
      <div className="border-b border-[#17342b]/10 bg-[#17342b] p-6 text-white md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-[#c9f66f] text-[#17342b]">
              <Icon name="calendar" className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#c9f66f]">
                Calendly Booking Area
              </p>
              <h3 className="font-display text-xl">Schedule a Consultation</h3>
            </div>
          </div>
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/80">
            UK Time (GMT)
          </span>
        </div>
      </div>

      {/* Interactive Consultation Type Selector */}
      <div className="p-6 md:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7e9589]">
          1. Select consultation focus
        </p>
        <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
          {contactData.consultationTypes.map((type) => {
            const active = type.id === selectedSession;
            return (
              <button
                key={type.id}
                type="button"
                onClick={() => setSelectedSession(type.id)}
                className={`relative rounded-2xl border p-4 text-left transition-colors ${
                  active
                    ? "border-[#17342b] text-[#17342b]"
                    : "border-[#17342b]/10 bg-white text-[#52685f] hover:border-[#17342b]/30"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="calendly-session-pill"
                    transition={SPRING_SMOOTH}
                    className="absolute inset-0 rounded-2xl bg-[#eaf0e6]"
                  />
                )}
                <div className="relative z-10">
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2d6b55]">
                    <Icon name="clock" className="h-3 w-3" />
                    {type.duration}
                  </span>
                  <p className="mt-1.5 text-sm font-semibold text-[#17342b]">{type.title}</p>
                </div>
              </button>
            );
          })}
        </div>

        <p className="mt-4 rounded-xl bg-[#eaf0e6]/60 px-4 py-3 text-xs leading-6 text-[#355147]">
          {activeType.summary}
        </p>

        {/* Visual Calendar & Time Slot Preview */}
        <div className="mt-6 grid gap-6 border-t border-[#17342b]/10 pt-6 sm:grid-cols-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7e9589]">
              2. Pick a day (Preview)
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {previewDays.map((item, idx) => {
                const active = idx === selectedDayIdx;
                return (
                  <button
                    key={item.date}
                    type="button"
                    onClick={() => {
                      setSelectedDayIdx(idx);
                      setSelectedSlot(item.slots[0]);
                    }}
                    className={`rounded-xl border px-3 py-3 text-center transition-all ${
                      active
                        ? "border-[#17342b] bg-[#17342b] text-white"
                        : "border-[#17342b]/12 bg-white text-[#17342b] hover:border-[#2d6b55]"
                    }`}
                  >
                    <p className={`text-[11px] ${active ? "text-[#c9f66f]" : "text-[#7e9589]"}`}>
                      {item.day}
                    </p>
                    <p className="mt-0.5 text-sm font-semibold">{item.date}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#7e9589]">
              3. Available times
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {currentDay.slots.map((slot) => {
                const active = slot === selectedSlot;
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setSelectedSlot(slot)}
                    className={`rounded-xl border py-3 text-sm font-semibold transition-all ${
                      active
                        ? "border-[#17342b] bg-[#c9f66f] text-[#17342b]"
                        : "border-[#17342b]/12 bg-white text-[#17342b] hover:border-[#2d6b55]"
                    }`}
                  >
                    {slot}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Ready-to-wire Developer Hook Notice */}
        <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-dashed border-[#2d6b55]/40 bg-white p-4 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#eaf0e6] text-[#2d6b55]">
              <Icon name="sliders" className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-semibold text-[#17342b]">
                Calendly widget container ready ({activeType.title} • {currentDay.date} at{" "}
                {selectedSlot})
              </p>
              <p className="mt-0.5 text-[11px] text-[#52685f]">
                Add your event link to <code className="font-semibold">CALENDLY_URL</code> in{" "}
                <code className="font-semibold">src/components/CalendlyEmbedSlot.tsx</code> to
                render your live Calendly calendar here.
              </p>
            </div>
          </div>
          <a
            href={`mailto:${contactData.email}?subject=${encodeURIComponent(
              `Consultation Request: ${activeType.title} (${currentDay.date} at ${selectedSlot})`
            )}`}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full bg-[#17342b] px-4 py-2 text-xs font-semibold text-[#c9f66f] transition-transform hover:-translate-y-0.5"
          >
            <span>Request via email</span>
            <Icon name="arrow" className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}

export default CalendlyEmbedSlot;
