import { motion } from "motion/react";
import type { ServiceSlug } from "../data/siteData";
import Icon from "./Icons";
import { EASE_OUT_EXPO } from "./Motion";

function VisualShell({
  label,
  badge,
  children,
}: {
  label: string;
  badge: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
      className="relative overflow-hidden rounded-[28px] border border-white/15 bg-[#1b3c31]/90 p-6 text-white shadow-[0_28px_70px_rgba(6,20,16,0.38)] backdrop-blur-md md:p-8"
    >
      <div className="pointer-events-none absolute -right-14 -top-14 h-48 w-48 rounded-full bg-[#c9f66f]/10 blur-2xl" />
      <div className="mb-6 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
        <span className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
          {label}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c9f66f]/15 px-3 py-1 text-xs font-semibold text-[#c9f66f]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#c9f66f]" />
          {badge}
        </span>
      </div>
      {children}
    </motion.div>
  );
}

function EsosVisual() {
  const bars = [
    { name: "Buildings & HVAC", pct: 58, detail: "Site heating, cooling & lighting" },
    { name: "Industrial Processes", pct: 27, detail: "Machinery, motors & compressed air" },
    { name: "Fleet & Transport", pct: 15, detail: "Commercial & grey-fleet mileage" },
  ];

  return (
    <VisualShell label="ESOS Audit Coverage Model" badge="95%+ Significant Energy">
      <div className="space-y-4">
        {bars.map((item, idx) => (
          <div key={item.name} className="rounded-2xl bg-white/5 p-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-semibold">{item.name}</span>
              <span className="font-display text-lg text-[#c9f66f]">{item.pct}%</span>
            </div>
            <p className="mt-0.5 text-xs text-white/55">{item.detail}</p>
            <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.85, delay: 0.15 + idx * 0.12, ease: EASE_OUT_EXPO }}
                style={{ width: `${item.pct}%`, transformOrigin: "left" }}
                className="h-full rounded-full bg-[#c9f66f]"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-2 gap-2.5">
        {["Lead Assessor Sign-Off", "Action Plan Ready", "Annual Progress Log", "Audit Evidence Pack"].map(
          (tag) => (
            <div
              key={tag}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#132d24] px-3 py-2 text-xs text-white/80"
            >
              <Icon name="check" className="h-3.5 w-3.5 shrink-0 text-[#c9f66f]" />
              <span>{tag}</span>
            </div>
          )
        )}
      </div>
    </VisualShell>
  );
}

function SecrVisual() {
  const scopes = [
    { label: "Scope 1", sub: "Natural gas & fleet fuel", pct: 44, dashOffset: 112 },
    { label: "Scope 2", sub: "Purchased electricity", pct: 41, dashOffset: 118 },
    { label: "Scope 3", sub: "Business travel mileage", pct: 15, dashOffset: 170 },
  ];

  return (
    <VisualShell label="SECR Carbon Breakdown" badge="Audit-Ready Ledger">
      <div className="grid items-center gap-6 sm:grid-cols-[170px_1fr]">
        <div className="relative mx-auto h-40 w-40">
          <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
            <circle cx="60" cy="60" r="46" stroke="rgba(255,255,255,0.1)" strokeWidth="10" fill="none" />
            <motion.circle
              cx="60"
              cy="60"
              r="46"
              stroke="#c9f66f"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="289"
              initial={{ strokeDashoffset: 289 }}
              animate={{ strokeDashoffset: 74 }}
              transition={{ duration: 1.1, delay: 0.15, ease: EASE_OUT_EXPO }}
            />
            <circle cx="60" cy="60" r="31" stroke="rgba(255,255,255,0.08)" strokeWidth="8" fill="none" />
            <motion.circle
              cx="60"
              cy="60"
              r="31"
              stroke="#64b891"
              strokeWidth="8"
              strokeLinecap="round"
              fill="none"
              strokeDasharray="195"
              initial={{ strokeDashoffset: 195 }}
              animate={{ strokeDashoffset: 56 }}
              transition={{ duration: 1.1, delay: 0.3, ease: EASE_OUT_EXPO }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
            <span className="text-[11px] uppercase tracking-wider text-white/55">Intensity</span>
            <span className="font-display text-2xl text-[#c9f66f]">-18.4%</span>
            <span className="text-[10px] text-white/60">YoY tCO2e / £m</span>
          </div>
        </div>

        <div className="space-y-3">
          {scopes.map((scope) => (
            <div
              key={scope.label}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5"
            >
              <div>
                <p className="text-sm font-semibold">{scope.label}</p>
                <p className="text-xs text-white/55">{scope.sub}</p>
              </div>
              <span className="font-display text-lg text-[#c9f66f]">{scope.pct}%</span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between rounded-xl border border-[#c9f66f]/25 bg-[#c9f66f]/10 px-4 py-3 text-xs">
        <span className="text-white/85">Includes Directors' Report Narrative & DEFRA Factors</span>
        <Icon name="fileText" className="h-4 w-4 shrink-0 text-[#c9f66f]" />
      </div>
    </VisualShell>
  );
}

function NetZeroVisual() {
  const stages = [
    { step: "01", label: "Baseline", note: "Full carbon footprint" },
    { step: "02", label: "Controls", note: "No/low-cost waste cut" },
    { step: "03", label: "Capex", note: "LED, solar & heat pumps" },
    { step: "04", label: "Residual", note: "Verified carbon removal" },
  ];

  return (
    <VisualShell label="4-Stage Decarbonisation Curve" badge="Optimise First">
      <div className="rounded-2xl bg-[#132d24] p-4">
        <svg viewBox="0 0 360 130" className="h-32 w-full overflow-visible">
          <defs>
            <linearGradient id="nz-area" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#c9f66f" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#c9f66f" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path
            d="M 10 22 C 95 26, 130 62, 190 78 C 245 92, 290 108, 350 112 L 350 124 L 10 124 Z"
            fill="url(#nz-area)"
          />
          <motion.path
            d="M 10 22 C 95 26, 130 62, 190 78 C 245 92, 290 108, 350 112"
            fill="none"
            stroke="#c9f66f"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.2, delay: 0.15, ease: EASE_OUT_EXPO }}
          />
          {[
            { cx: 10, cy: 22 },
            { cx: 120, cy: 50 },
            { cx: 230, cy: 88 },
            { cx: 350, cy: 112 },
          ].map((pt, i) => (
            <motion.circle
              key={pt.cx}
              cx={pt.cx}
              cy={pt.cy}
              r="5"
              fill="#17342b"
              stroke="#c9f66f"
              strokeWidth="2.5"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.35 + i * 0.18, ease: EASE_OUT_EXPO }}
            />
          ))}
        </svg>
        <div className="mt-1 flex justify-between text-[10px] uppercase tracking-wider text-white/45">
          <span>Today</span>
          <span>Short-term controls</span>
          <span>Capital phase</span>
          <span>Net Zero</span>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2.5">
        {stages.map((s) => (
          <div key={s.step} className="rounded-xl border border-white/10 bg-white/5 p-3">
            <span className="text-[11px] font-bold text-[#c9f66f]">STAGE {s.step}</span>
            <p className="mt-0.5 text-sm font-semibold">{s.label}</p>
            <p className="text-xs text-white/55">{s.note}</p>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

function ProcurementVisual() {
  return (
    <VisualShell label="Wholesale Timing & Tariff Intelligence" badge="REGO Backed">
      <div className="rounded-2xl bg-[#132d24] p-4">
        <div className="mb-2 flex items-center justify-between text-xs text-white/60">
          <span>12-Month Wholesale Forward Curve</span>
          <span className="text-[#c9f66f]">Target Buying Windows</span>
        </div>
        <svg viewBox="0 0 360 120" className="h-28 w-full overflow-visible">
          <rect x="108" y="8" width="54" height="104" rx="8" fill="rgba(201,246,111,0.12)" />
          <rect x="252" y="8" width="54" height="104" rx="8" fill="rgba(201,246,111,0.12)" />
          <motion.path
            d="M 8 34 Q 48 16, 86 42 T 135 82 T 205 46 T 278 88 T 352 54"
            fill="none"
            stroke="#c9f66f"
            strokeWidth="3"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.15, delay: 0.15, ease: EASE_OUT_EXPO }}
          />
          <circle cx="135" cy="82" r="5" fill="#c9f66f" />
          <circle cx="278" cy="88" r="5" fill="#c9f66f" />
        </svg>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
        {[
          { k: "0%", v: "Hidden fees" },
          { k: "kVA", v: "Capacity check" },
          { k: "100%", v: "REGO option" },
        ].map((metric) => (
          <div key={metric.v} className="rounded-xl border border-white/10 bg-white/5 px-2 py-3">
            <p className="font-display text-xl text-[#c9f66f]">{metric.k}</p>
            <p className="mt-0.5 text-[11px] text-white/60">{metric.v}</p>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

function SiteAuditsVisual() {
  const systems = [
    { name: "HVAC & Boiler Plant", savings: "14% cut", payback: "1.4 yr payback", fill: 84 },
    { name: "BMS Time Scheduling", savings: "11% cut", payback: "Immediate", fill: 92 },
    { name: "Lighting & Controls", savings: "9% cut", payback: "2.1 yr payback", fill: 76 },
    { name: "Water & Fabric Loss", savings: "6% cut", payback: "1.8 yr payback", fill: 65 },
  ];

  return (
    <VisualShell label="Technical Site Appraisal Matrix" badge="Chartered Survey">
      <div className="space-y-3">
        {systems.map((sys, idx) => (
          <div key={sys.name} className="rounded-xl border border-white/10 bg-white/5 p-3.5">
            <div className="flex items-center justify-between gap-2 text-sm">
              <span className="font-semibold">{sys.name}</span>
              <span className="rounded-full bg-[#c9f66f]/15 px-2.5 py-0.5 text-xs font-semibold text-[#c9f66f]">
                {sys.savings}
              </span>
            </div>
            <div className="mt-2.5 flex items-center gap-3">
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 0.75, delay: 0.15 + idx * 0.1, ease: EASE_OUT_EXPO }}
                  style={{ width: `${sys.fill}%`, transformOrigin: "left" }}
                  className="h-full rounded-full bg-[#c9f66f]"
                />
              </div>
              <span className="text-[11px] text-white/55">{sys.payback}</span>
            </div>
          </div>
        ))}
      </div>
    </VisualShell>
  );
}

function EncoVisual() {
  const pillars = [
    { name: "Staff Awareness & Culture", score: 90 },
    { name: "Local Energy Champions", score: 84 },
    { name: "Meter Feedback Loops", score: 88 },
    { name: "Operational Discipline", score: 94 },
    { name: "EnCo Accreditation Proof", score: 96 },
  ];

  return (
    <VisualShell label="Energy Conscious Organisation" badge="EI & ESTA Backed">
      <div className="space-y-3">
        {pillars.map((pillar, idx) => (
          <div key={pillar.name} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-white/85">{pillar.name}</span>
              <span className="font-semibold text-[#c9f66f]">{pillar.score}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 0.12 + idx * 0.09, ease: EASE_OUT_EXPO }}
                style={{ width: `${pillar.score}%`, transformOrigin: "left" }}
                className="h-full rounded-full bg-gradient-to-r from-[#6ec997] to-[#c9f66f]"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center gap-3 rounded-2xl border border-white/10 bg-[#132d24] p-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#c9f66f] text-[#17342b]">
          <Icon name="users" className="h-5 w-5" />
        </span>
        <div>
          <p className="text-sm font-semibold">5–15% sustained behavioural reduction</p>
          <p className="text-xs text-white/55">
            Locks in technical upgrades by preventing manual thermostat & switch overrides.
          </p>
        </div>
      </div>
    </VisualShell>
  );
}

export function ServiceVisual({ slug }: { slug: ServiceSlug }) {
  switch (slug) {
    case "esos":
      return <EsosVisual />;
    case "secr":
      return <SecrVisual />;
    case "net-zero":
      return <NetZeroVisual />;
    case "procurement":
      return <ProcurementVisual />;
    case "site-audits":
      return <SiteAuditsVisual />;
    case "enco":
      return <EncoVisual />;
  }
}

export default ServiceVisual;
