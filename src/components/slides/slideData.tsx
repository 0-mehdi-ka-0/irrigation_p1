import type { ReactNode } from "react";
import {
  Droplets,
  History,
  Cpu,
  Globe,
  BarChart3,
  Target,
  Layers,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
} from "lucide-react";
import slideHero from "@/assets/slide-hero.jpg";
import slideHistory from "@/assets/slide-history.jpg";
import slidePlant from "@/assets/slide-plant.jpg";
import slideWater from "@/assets/slide-water.jpg";

export type Slide = {
  id: number;
  title?: string;
  render: () => ReactNode;
};

// ---------- Helpers ----------
const SectionTitle = ({
  icon: Icon,
  kicker,
  title,
}: {
  icon?: any;
  kicker?: string;
  title: string;
}) => (
  <div className="mb-6">
    {kicker && (
      <div className="inline-flex items-center gap-2 text-emerald font-semibold tracking-widest uppercase text-sm mb-2">
        {Icon && <Icon className="w-4 h-4" />} {kicker}
      </div>
    )}
    <h2 className="text-4xl font-extrabold leading-tight">{title}</h2>
    <div className="h-1 w-24 bg-gradient-to-r from-emerald to-transparent mt-3 rounded-full" />
  </div>
);

const Card = ({ children, className = "" }: { children: ReactNode; className?: string }) => (
  <div
    className={`bg-card border border-border rounded-2xl p-6 shadow-[var(--shadow-card)] ${className}`}
  >
    {children}
  </div>
);

const mark = (s: string) => {
  if (s === "✅") return <span className="text-emerald font-bold">✅</span>;
  if (s === "⚠️") return <span className="text-amber-500 font-bold">⚠️</span>;
  if (s === "❌") return <span className="text-destructive font-bold">❌</span>;
  return <span>{s}</span>;
};

// Reusable 2x2 quadrant module slide
const quad = (
  kicker: string,
  title: string,
  cards: { h: string; items: string[] }[],
  img?: { src: string; alt: string },
) => (
  <div className="h-full flex flex-col px-16 py-10">
    <div className="flex items-center justify-between gap-6">
      <SectionTitle kicker={kicker} title={title} icon={Layers} />
      {img && (
        <img
          src={img.src}
          alt={img.alt}
          width={768}
          height={768}
          loading="lazy"
          className="w-40 h-28 object-cover rounded-xl border border-border shadow-[var(--shadow-card)] shrink-0"
        />
      )}
    </div>
    <div className="grid grid-cols-2 gap-5 flex-1">
      {cards.map((c, i) => (
        <Card key={i} className="flex flex-col">
          <div className="text-emerald font-bold uppercase tracking-wider text-xs mb-3">{c.h}</div>
          <ul className="space-y-2 text-sm">
            {c.items.map((it, j) => (
              <li key={j} className="flex gap-2">
                <span className="text-emerald mt-1">•</span>
                <span>{it}</span>
              </li>
            ))}
          </ul>
        </Card>
      ))}
    </div>
  </div>
);

// ---------- Slides ----------
export const slides: Slide[] = [
  // 1 TITLE
  {
    id: 1,
    render: () => (
      <div className="relative h-full flex flex-col items-center justify-center text-center px-16 overflow-hidden">
        <img
          src={slideHero}
          alt="Smart irrigation field with IoT sensors and solar panel"
          width={1280}
          height={768}
          className="absolute inset-0 w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-emerald/10" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full border border-emerald/20 ripple" />
          <div
            className="absolute w-[600px] h-[600px] rounded-full border border-emerald/20 ripple"
            style={{ animationDelay: "1s" }}
          />
          <div
            className="absolute w-[600px] h-[600px] rounded-full border border-emerald/20 ripple"
            style={{ animationDelay: "2s" }}
          />
        </div>
        <div className="relative z-10 max-w-5xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald/10 border border-emerald/30 text-emerald font-semibold text-sm tracking-widest uppercase mb-8">
            <Droplets className="w-4 h-4" /> Academic Presentation · 2026
          </div>
          <h1 className="text-6xl font-extrabold leading-[1.05] mb-6 text-navy-deep">
            Autonomous Smart Irrigation Systems
          </h1>
          <p className="text-2xl text-muted-foreground font-light mb-12">
            A Comparative Study and System Proposal
          </p>
          <div className="flex flex-wrap justify-center gap-8 text-left">
            <div className="px-6 py-4 border-l-4 border-emerald">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Supervising Professor
              </div>
              <div className="text-lg font-semibold">Pr O. Hioual</div>
            </div>
            <div className="px-6 py-4 border-l-4 border-emerald/40">
              <div className="text-xs uppercase tracking-widest text-muted-foreground">
                Institution
              </div>
              <div className="text-lg font-semibold">NHSAST · Academic 2026</div>
            </div>
          </div>
        </div>
      </div>
    ),
  },

  // 2 TOC
  {
    id: 2,
    render: () => {
      const items = [
        { icon: History, label: "Historical Evolution of Irrigation" },
        { icon: Cpu, label: "Technologies Used" },
        { icon: Globe, label: "State-of-the-Art Systems & Projects" },
        { icon: BarChart3, label: "Comparative Analysis" },
        { icon: Target, label: "Research Problematic" },
        { icon: Layers, label: "Proposed System Architecture" },
        { icon: CheckCircle2, label: "Conclusion & Perspectives" },
      ];
      return (
        <div className="h-full flex flex-col justify-center px-20">
          <SectionTitle kicker="Outline" title="Table of Contents" />
          <div className="grid grid-cols-2 gap-5">
            {items.map((it, i) => (
              <div
                key={i}
                className="flex items-center gap-5 p-5 rounded-xl bg-card border border-emerald/20 hover:border-emerald/60 transition-colors shadow-[var(--shadow-card)]"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald/15 text-emerald flex items-center justify-center shrink-0">
                  <it.icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-xs text-emerald font-semibold">0{i + 1}</div>
                  <div className="text-lg font-semibold">{it.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    },
  },

  // 3 TIMELINE
  {
    id: 3,
    render: () => {
      const t = [
        { y: "6000 BC", t: "Ancient Canals", d: "Gravity-fed earthen channels (Mesopotamia, Nile)" },
        { y: "200 BC", t: "Qanats & Aqueducts", d: "Underground channels, Roman aqueducts" },
        { y: "1700s", t: "Water Wheels & Pumps", d: "Animal/wind-powered lifting" },
        { y: "1850s", t: "Steam Pumps", d: "Large-scale water delivery" },
        { y: "1930s", t: "Sprinkler Systems", d: "Center pivot, overhead rotating" },
        { y: "1960s", t: "Drip/Micro Irrigation", d: "Root-zone delivery (S. Blass, Israel)" },
        { y: "1990s", t: "Sensor Automation", d: "Soil moisture sensors, timers" },
        { y: "2010s", t: "IoT Smart Sensors", d: "Wireless real-time monitoring" },
        { y: "2020s", t: "Autonomous Systems", d: "Predictive control & automation" },
      ];
      return (
        <div className="h-full flex flex-col px-16 py-12">
          <div className="flex items-center justify-between gap-6">
            <SectionTitle kicker="01 · History" title="Historical Evolution of Irrigation" icon={History} />
            <img
              src={slideHistory}
              alt="Ancient irrigation canals and earthen water channels"
              width={768}
              height={768}
              loading="lazy"
              className="w-40 h-28 object-cover rounded-xl border border-border shadow-[var(--shadow-card)] shrink-0"
            />
          </div>
          <div className="relative flex-1 flex items-center">
            <div className="absolute left-0 right-0 top-1/2 h-1 bg-gradient-to-r from-emerald/20 via-emerald to-emerald/20 rounded-full" />
            <div className="relative grid grid-cols-9 gap-2 w-full">
              {t.map((m, i) => (
                <div
                  key={i}
                  className={`flex flex-col items-center ${i % 2 === 0 ? "pt-0 pb-40" : "pt-40 pb-0"}`}
                >
                  <div className={`text-center ${i % 2 === 0 ? "order-1" : "order-3"}`}>
                    <div className="text-emerald font-bold text-sm">{m.y}</div>
                    <div className="font-semibold text-sm mt-1 leading-tight">{m.t}</div>
                    <div className="text-xs text-muted-foreground mt-1 leading-tight">{m.d}</div>
                  </div>
                  <div className="order-2 w-5 h-5 rounded-full bg-emerald border-4 border-background shadow-[var(--shadow-glow)] my-3 z-10" />
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    },
  },

  // 4 TECHNOLOGIES
  {
    id: 4,
    render: () => {
      const tech = [
        { i: "📡", n: "IoT Sensors", d: "Soil moisture, temperature, humidity, EC — real-time field data." },
        { i: "📶", n: "Wireless Communication", d: "LoRa, Zigbee, Wi-Fi, NB-IoT — long-range low-power data." },
        { i: "🔌", n: "Microcontrollers & Edge", d: "Arduino, Raspberry Pi, ESP32 — local processing & control." },
        { i: "☀️", n: "Solar Energy Systems", d: "Off-grid power supply for remote deployments." },
        { i: "🔧", n: "Actuators & Valves", d: "Automated water flow control based on thresholds." },
        { i: "☁️", n: "Cloud Platforms", d: "AWS IoT, Google Cloud, ThingsBoard — storage & dashboards." },
        { i: "📊", n: "Data Analytics", d: "Forecasting, scheduling optimization, rule engines." },
        { i: "👁️", n: "Computer Vision", d: "Plant health detection via image processing & NDVI." },
        { i: "🔮", n: "Digital Twins", d: "Virtual crop/field simulation for decisions." },
        { i: "📱", n: "Mobile & Web Apps", d: "Farmer-facing dashboards and alert systems." },
      ];
      return (
        <div className="h-full flex flex-col px-16 py-10">
          <SectionTitle kicker="02 · Building Blocks" title="Technologies Used" icon={Cpu} />
          <div className="grid grid-cols-5 gap-4 flex-1">
            {tech.map((t, i) => (
              <Card key={i} className="flex flex-col hover:border-emerald/60 transition">
                <div className="text-4xl mb-3">{t.i}</div>
                <div className="font-bold text-base mb-2 leading-tight">{t.n}</div>
                <div className="text-xs text-muted-foreground leading-snug">{t.d}</div>
              </Card>
            ))}
          </div>
        </div>
      );
    },
  },

  // 5 STATE OF THE ART
  {
    id: 5,
    render: () => {
      const p = [
        { n: "WaterBee", c: "EU", w: "40%", s: "WSN precision irrigation (ZigBee mesh + cloud)", crop: "Vineyards, vegetables", l: "No plant monitoring; no offline mode" },
        { n: "CropX", c: "USA", w: "25%", s: "Smart soil sensors + cloud AI (SaaS)", crop: "Cereals, row crops", l: "Fully cloud-dependent" },
        { n: "Solar IoT Irrigation", c: "India · 2022", w: "30%", s: "ESP32 + Solar panel + LoRa", crop: "Smallholder farms", l: "Small scale; no weather/plant modules" },
        { n: "IRRIMET", c: "Morocco/Algeria", w: "20%", s: "FAO ETo scheduling (Penman-Monteith)", crop: "Wheat, barley", l: "No real-time sensors; not reactive" },
        { n: "Microsoft FarmBeats", c: "USA", w: "30%", s: "Multi-sensor + edge + TVWS", crop: "Research farms", l: "Complex, costly; not for smallholders" },
        { n: "IBM Watson Agri.", c: "Global", w: "20%", s: "Satellite imagery + IoT advisory", crop: "Large commercial farms", l: "Advisory only — no actuation" },
      ];
      return (
        <div className="h-full flex flex-col px-16 py-10">
          <SectionTitle kicker="03 · Landscape" title="State-of-the-Art Projects" icon={Globe} />
          <div className="grid grid-cols-3 gap-4 flex-1">
            {p.map((x, i) => (
              <Card key={i} className="flex flex-col border-t-4 border-t-emerald">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="font-bold text-lg leading-tight">{x.n}</div>
                    <div className="text-xs text-emerald">{x.c}</div>
                  </div>
                  <div className="text-2xl font-extrabold text-emerald shrink-0">{x.w}</div>
                </div>
                <div className="space-y-1.5 mt-auto text-xs">
                  <div><span className="text-emerald font-semibold">Stack:</span> {x.s}</div>
                  <div><span className="text-amber-500 font-semibold">Crop:</span> {x.crop}</div>
                  <div><span className="text-destructive font-semibold">Limit:</span> {x.l}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      );
    },
  },

  // 6 COMPARATIVE
  {
    id: 6,
    render: () => {
      const cols = ["Project", "IoT", "Auto", "Solar", "Real-Time", "Plant", "Weather", "Edge", "Cost"];
      const rows: string[][] = [
        ["WaterBee", "✅", "✅", "⚠️", "✅", "❌", "⚠️", "❌", "$$$"],
        ["CropX", "✅", "✅", "❌", "✅", "❌", "✅", "❌", "$$$"],
        ["Solar IoT", "✅", "⚠️", "✅", "✅", "❌", "❌", "⚠️", "$"],
        ["IRRIMET", "⚠️", "⚠️", "❌", "❌", "❌", "✅", "❌", "$$"],
        ["FarmBeats", "✅", "✅", "⚠️", "✅", "⚠️", "✅", "✅", "$$$"],
        ["IBM Watson", "✅", "⚠️", "❌", "⚠️", "❌", "✅", "❌", "$$$$"],
        ["Our Proposal", "✅", "✅", "✅", "✅", "✅", "✅", "✅", "$$"],
      ];
      return (
        <div className="h-full flex flex-col px-16 py-10">
          <SectionTitle kicker="04 · Benchmark" title="Comparative Analysis" icon={BarChart3} />
          <div className="overflow-hidden rounded-xl border border-border bg-card">
            <table className="w-full text-sm">
              <thead className="bg-emerald text-white">
                <tr>
                  {cols.map((c) => (
                    <th key={c} className="px-3 py-3 text-left font-bold">{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr
                    key={i}
                    className={`border-t border-border ${
                      i === rows.length - 1
                        ? "bg-emerald/15 font-bold"
                        : i % 2 === 1
                          ? "bg-secondary/50"
                          : ""
                    }`}
                  >
                    {r.map((cell, j) => (
                      <td key={j} className="px-3 py-2.5">
                        {j === 0 ? cell : mark(cell)}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="text-xs text-muted-foreground mt-2">
            Legend: ✅ Full · ⚠️ Partial · ❌ Absent
          </div>
          <Card className="mt-4 border-l-4 border-l-amber-500 bg-amber-500/10">
            <div className="flex gap-3 items-start">
              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-sm leading-relaxed">
                <span className="font-bold text-amber-600">Identified gaps:</span> No existing system
                unifies soil + weather + plant monitoring with edge autonomy and solar power at an
                accessible cost. Our proposal targets all these gaps simultaneously.
              </p>
            </div>
          </Card>
        </div>
      );
    },
  },

  // 7 PROBLEMATIC
  {
    id: 7,
    render: () => (
      <div className="h-full flex flex-col px-16 py-10">
        <SectionTitle kicker="05 · Problem" title="What Gap Does Our Research Address?" icon={Target} />
        <Card className="border-l-4 border-l-emerald mb-6">
          <p className="text-base leading-relaxed">
            Despite advances in smart irrigation, most existing systems focus primarily on{" "}
            <span className="text-emerald font-semibold">soil moisture monitoring</span>, lack
            integrated <span className="text-emerald font-semibold">plant health analysis</span>,
            depend heavily on <span className="text-emerald font-semibold">cloud connectivity</span>{" "}
            causing delays, and are not optimized for{" "}
            <span className="text-emerald font-semibold">semi-arid regions</span> with unstable
            network coverage.
          </p>
        </Card>
        <div className="grid grid-cols-2 gap-6 flex-1">
          <Card>
            <h3 className="font-bold text-xl mb-4 text-destructive">Key Challenges</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                "No unified system combining soil + weather + plant monitoring",
                "High energy dependency and limited solar autonomy",
                "Limited edge processing for offline operation",
                "Poor adaptability to local crop varieties",
                "Complex interfaces reducing farmer accessibility",
              ].map((c, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-destructive">✕</span>
                  {c}
                </li>
              ))}
            </ul>
          </Card>
          <Card>
            <h3 className="font-bold text-xl mb-4 text-emerald">Research Questions</h3>
            <ol className="space-y-3 text-sm">
              {[
                "How can IoT technologies be combined to build a fully autonomous irrigation system?",
                "How can plant physiological monitoring improve irrigation scheduling precision?",
                "Can edge computing reduce latency and improve reliability without cloud dependency?",
              ].map((q, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-emerald font-bold shrink-0">Q{i + 1}.</span>
                  <span>{q}</span>
                </li>
              ))}
            </ol>
          </Card>
        </div>
      </div>
    ),
  },

  // 8 SYSTEM INTEGRATION OVERVIEW
  {
    id: 8,
    render: () => {
      const Box = ({ children, cls }: { children: ReactNode; cls: string }) => (
        <div className={`rounded-xl px-4 py-3 text-sm font-semibold text-center border shadow-sm ${cls}`}>
          {children}
        </div>
      );
      const Arrow = () => <div className="text-emerald text-3xl font-bold self-center">→</div>;
      return (
        <div className="h-full flex flex-col px-16 py-10">
          <SectionTitle kicker="06 · Proposal — Overview" title="Proposed System Architecture" icon={Layers} />
          <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] gap-4 flex-1 items-stretch">
            <div className="flex flex-col gap-3 justify-center">
              <div className="text-xs uppercase tracking-wider text-emerald font-bold mb-1">Input Modules</div>
              <Box cls="bg-card border-emerald/30">🌱 Soil Monitoring</Box>
              <Box cls="bg-card border-emerald/30">🌦️ Weather Monitoring</Box>
              <Box cls="bg-card border-emerald/30">🌿 Plant Monitoring</Box>
              <Box cls="bg-card border-emerald/30">☀️ Solar Power</Box>
            </div>
            <Arrow />
            <div className="flex flex-col gap-3 justify-center">
              <div className="text-xs uppercase tracking-wider text-emerald font-bold mb-1">Processing Hub</div>
              <Box cls="bg-sky-500/15 border-sky-500/40 text-sky-700">📡 IoT Communication<br />LoRa · MQTT · 4G</Box>
              <Box cls="bg-violet-500/15 border-violet-500/40 text-violet-700">🖥️ Data Processing<br />Edge + Cloud</Box>
            </div>
            <Arrow />
            <div className="flex flex-col gap-3 justify-center">
              <div className="text-xs uppercase tracking-wider text-emerald font-bold mb-1">Outputs</div>
              <Box cls="bg-emerald/15 border-emerald/40 text-emerald">💧 Irrigation Control<br />Valves · Fertigation · Zones</Box>
              <Box cls="bg-emerald/15 border-emerald/40 text-emerald">📱 Mobile App</Box>
              <Box cls="bg-emerald/15 border-emerald/40 text-emerald">🖥️ Web Dashboard</Box>
            </div>
          </div>
        </div>
      );
    },
  },

  // 9 ARCHITECTURAL LAYERS
  {
    id: 9,
    render: () => {
      const layers = [
        { n: "1 · Field Layer", d: "Physical sensors & actuators deployed in the field", c: "bg-emerald/15 border-emerald/40" },
        { n: "2 · Communication Layer", d: "LoRa / MQTT / 4G — data transmission protocols", c: "bg-sky-500/15 border-sky-500/40" },
        { n: "3 · Processing Layer", d: "Edge compute (ESP32/RPi) + optional Cloud sync", c: "bg-violet-500/15 border-violet-500/40" },
        { n: "4 · Decision Layer", d: "Rule engine, AI scheduling, threshold logic", c: "bg-amber-500/15 border-amber-500/40" },
        { n: "5 · Control Layer", d: "Solenoid valves, fertigation injectors, zone management", c: "bg-rose-500/15 border-rose-500/40" },
        { n: "6 · User Layer", d: "Mobile app + Web dashboard for farmer interaction", c: "bg-teal-600/15 border-teal-600/40" },
      ];
      return (
        <div className="h-full flex flex-col px-16 py-8">
          <SectionTitle kicker="06 · Architecture — Layers" title="System Layers Definition" icon={Layers} />
          <p className="text-sm text-muted-foreground mb-3">
            The proposed system follows a 6-layer IoT architecture. Each layer has a specific
            responsibility, communicating only with adjacent layers — ensuring modularity, resilience,
            and scalability.
          </p>
          <div className="flex flex-col gap-1.5 flex-1 justify-center">
            {layers.map((l, i) => (
              <div key={i}>
                <div className={`rounded-xl border px-5 py-2.5 flex items-center justify-between ${l.c}`}>
                  <span className="font-bold text-base">{l.n}</span>
                  <span className="text-sm text-muted-foreground text-right">{l.d}</span>
                </div>
                {i < layers.length - 1 && (
                  <div className="text-center text-emerald text-lg leading-none">↓</div>
                )}
              </div>
            ))}
          </div>
        </div>
      );
    },
  },

  // 10 MODULE 1&2 SOIL & WEATHER
  {
    id: 10,
    render: () => (
      <div className="h-full flex flex-col px-16 py-10">
        <SectionTitle kicker="06 · Architecture" title="Modules 1 & 2 · Soil & Weather Monitoring" icon={Layers} />
        <div className="grid grid-cols-2 gap-6 flex-1">
          <Card className="bg-emerald/5 border-emerald/30 flex flex-col">
            <div className="text-emerald font-bold uppercase tracking-wider text-sm mb-4">🌱 Soil Monitoring</div>
            <div className="grid grid-cols-2 gap-3 text-xs flex-1">
              {[
                { h: "Sensors", v: "Capacitive moisture, EC sensors, soil temp probes, pH" },
                { h: "Parameters", v: "VWC, Electrical Conductivity, Soil Temp, Nutrients" },
                { h: "Placement", v: "Multi-depth: 10 cm / 30 cm / 60 cm" },
                { h: "Output", v: "Irrigation deficit index, field capacity status" },
              ].map((q, i) => (
                <div key={i} className="bg-card rounded-lg p-3 border border-border">
                  <div className="text-emerald font-semibold uppercase text-[10px] mb-1">{q.h}</div>
                  {q.v}
                </div>
              ))}
            </div>
          </Card>
          <Card className="bg-sky-500/5 border-sky-500/30 flex flex-col">
            <div className="text-sky-600 font-bold uppercase tracking-wider text-sm mb-4">🌦️ Weather Monitoring</div>
            <div className="grid grid-cols-2 gap-3 text-xs flex-1">
              {[
                { h: "Sensors", v: "DHT22, Rain Gauge, Anemometer, Pyranometer, BMP280" },
                { h: "Parameters", v: "Air temp, humidity, wind, rainfall, solar radiation" },
                { h: "Integration", v: "ETo calculation via Penman-Monteith method" },
                { h: "Data Use", v: "Scheduling, frost alerts, heat stress warnings" },
              ].map((q, i) => (
                <div key={i} className="bg-card rounded-lg p-3 border border-border">
                  <div className="text-sky-600 font-semibold uppercase text-[10px] mb-1">{q.h}</div>
                  {q.v}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    ),
  },

  // 11 MODULE 3 PLANT
  {
    id: 11,
    render: () =>
      quad("06 · Architecture", "Module 3 · Plant Monitoring", [
        { h: "Approach", items: ["RGB & NIR camera monitoring (field poles)", "Leaf condition sensors (contact-based)", "NDVI analysis for crop vigor assessment"] },
        { h: "Sensors & Tools", items: ["Leaf wetness sensor", "NDVI camera module", "Chlorophyll meter", "Thermal infrared camera (canopy temp)"] },
        { h: "Parameters Measured", items: ["Leaf water potential (stress indicator)", "Canopy temperature", "NDVI index (0.0 to 1.0)", "Visible disease symptoms"] },
        { h: "Output", items: ["Plant health score (0–100 composite)", "Irrigation urgency flag (Normal/Stressed/Critical)", "Disease alert (early warning)"] },
      ], { src: slidePlant, alt: "Crop leaf with water droplets and plant health camera sensor" }),
  },

  // 12 MODULE 4 IRRIGATION CONTROL
  {
    id: 12,
    render: () =>
      quad("06 · Architecture", "Module 4 · Irrigation Control", [
        { h: "Components", items: ["Solenoid valves (NC, 12V/24V DC)", "Flow meters (pulse-type, ±2%)", "Pressure sensors (0–10 bar)", "Fertigation injectors (Venturi/dosatron)"] },
        { h: "Control Logic", items: ["Sensor thresholds (VWC below capacity → trigger)", "Automated scheduling rules", "AI-driven override (LSTM prediction)", "Rainfall interception (auto-skip)"] },
        { h: "Operating Modes", items: ["Manual — farmer command via app", "Scheduled — time-based with overrides", "Autonomous — sensor-driven + AI-predicted"] },
        { h: "Features", items: ["Zone-by-zone control (up to 12 zones)", "Water volume metering (per-session)", "Fertigation integration", "Solar battery backup (≥ 5 days)"] },
      ]),
  },

  // 13 MODULES 5&6 COMMUNICATION & DATA
  {
    id: 13,
    render: () => (
      <div className="h-full flex flex-col px-16 py-10">
        <SectionTitle kicker="06 · Architecture" title="Modules 5 & 6 · IoT Communication & Data Processing" icon={Layers} />
        <div className="grid grid-cols-2 gap-6 flex-1">
          <Card className="bg-sky-500/5 border-sky-500/30 flex flex-col text-xs space-y-2">
            <div className="text-sky-600 font-bold uppercase tracking-wider text-sm mb-1">📡 IoT Communication</div>
            <div><span className="font-semibold text-sky-600">Architecture:</span> Hybrid Star + Mesh (ESP32 mesh → LoRa gateway → cloud)</div>
            <div>
              <span className="font-semibold text-sky-600">Protocols:</span>
              <ul className="mt-1 space-y-0.5">
                <li>• LoRaWAN — long range (10–15 km), primary backbone</li>
                <li>• MQTT — lightweight cloud messaging (QoS 0/1/2)</li>
                <li>• Zigbee — short-range sensor mesh (&lt;100 m)</li>
                <li>• 4G/NB-IoT — cellular fallback</li>
              </ul>
            </div>
            <div><span className="font-semibold text-sky-600">Hardware:</span> Raspberry Pi 4 + LoRa HAT + 4G SIM / ESP32 clusters</div>
            <div><span className="font-semibold text-sky-600">Security:</span> TLS 1.3, MQTT auth tokens, AES-128 payload encryption</div>
          </Card>
          <Card className="bg-violet-500/5 border-violet-500/30 flex flex-col text-xs space-y-2">
            <div className="text-violet-600 font-bold uppercase tracking-wider text-sm mb-1">🖥️ Data Processing</div>
            <div>
              <span className="font-semibold text-violet-600">Edge (no internet):</span>
              <ul className="mt-1 space-y-0.5">
                <li>• Real-time anomaly detection</li>
                <li>• Threshold valve control (&lt; 2 sec latency)</li>
                <li>• Offline operation (72h buffer)</li>
              </ul>
            </div>
            <div>
              <span className="font-semibold text-violet-600">Cloud (connected):</span>
              <ul className="mt-1 space-y-0.5">
                <li>• Historical analytics (30-day trends)</li>
                <li>• Dashboard visualization (ThingsBoard)</li>
                <li>• Long-term storage (InfluxDB)</li>
              </ul>
            </div>
            <div><span className="font-semibold text-violet-600">Pipeline:</span> Raw → Preprocess → Features → Decision → Actuation</div>
            <div><span className="font-semibold text-violet-600">Tools:</span> Python, TensorFlow Lite, ThingsBoard, InfluxDB</div>
          </Card>
        </div>
      </div>
    ),
  },

  // 14 OUTCOMES / KPIs
  {
    id: 14,
    render: () => {
      const small = [
        { v: "± 5%", l: "Irrigation Accuracy", s: "of optimal dose" },
        { v: "≥ 98%", l: "System Uptime", s: "annual availability" },
        { v: "≥ 10 km", l: "Communication Range", s: "via LoRa" },
        { v: "< 2 s", l: "Edge Latency", s: "decision to action" },
        { v: "≥ 5 days", l: "Solar Autonomy", s: "without sun" },
        { v: "≥ 95%", l: "Sensor Reliability", s: "valid readings" },
      ];
      return (
        <div className="h-full flex flex-col px-16 py-10">
          <SectionTitle kicker="Validation" title="Expected Outcomes & Performance Metrics" icon={CheckCircle2} />
          <div className="grid grid-cols-3 gap-5 flex-1">
            <Card className="bg-emerald text-white flex flex-col items-center justify-center text-center row-span-2 overflow-hidden relative p-0">
              <img
                src={slideWater}
                alt="Drip irrigation watering a young plant in soil"
                width={768}
                height={768}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-cover opacity-30"
              />
              <div className="relative z-10 flex flex-col items-center justify-center p-6">
                <div className="text-6xl mb-4">💧</div>
                <div className="text-6xl font-extrabold">≥ 35%</div>
                <div className="text-xl font-bold mt-2">Water Savings</div>
                <div className="text-sm opacity-90 mt-1">vs traditional irrigation</div>
              </div>
            </Card>
            {small.map((m, i) => (
              <Card key={i} className="flex flex-col justify-center">
                <div className="text-3xl font-extrabold text-emerald">{m.v}</div>
                <div className="font-bold text-sm mt-1">{m.l}</div>
                <div className="text-xs text-muted-foreground">{m.s}</div>
              </Card>
            ))}
          </div>
        </div>
      );
    },
  },

  // 15 CONCLUSION
  {
    id: 15,
    render: () => (
      <div className="h-full flex flex-col px-16 py-8">
        <SectionTitle kicker="07 · Closing" title="Conclusion & Future Perspectives" icon={CheckCircle2} />
        <div className="grid grid-cols-2 gap-6 flex-1">
          <div className="flex flex-col gap-3">
            <div className="text-emerald font-bold uppercase tracking-wider text-xs">Novelty Highlights</div>
            {[
              "First fully unified architecture combining soil, weather, and plant monitoring with edge-level autonomy — at accessible cost.",
              "Solar-powered, LoRa-driven design optimized for semi-arid regions with intermittent connectivity — built for North African conditions.",
              "Modular, low-cost hardware stack for farmer accessibility — deployment cost target under $200 per node.",
            ].map((t, i) => (
              <Card key={i} className="border-l-4 border-l-emerald flex gap-3 py-3">
                <span className="text-emerald font-extrabold text-lg">0{i + 1}</span>
                <span className="text-sm">{t}</span>
              </Card>
            ))}
          </div>
          <div className="flex flex-col gap-4">
            <div className="text-emerald font-bold uppercase tracking-wider text-xs">Future Perspectives</div>
            <div className="grid grid-cols-2 gap-3">
              {[
                { i: "🛰️", t: "Satellite imagery", d: "Sentinel-2 NDVI maps for multi-field coverage" },
                { i: "🔗", t: "Federated learning", d: "Distributed AI without data sharing" },
                { i: "⛓️", t: "Blockchain traceability", d: "Tamper-proof irrigation logging" },
                { i: "🏠", t: "Greenhouse expansion", d: "Adapt to controlled indoor environments" },
              ].map((f, i) => (
                <Card key={i} className="text-xs">
                  <div className="text-2xl mb-1">{f.i}</div>
                  <div className="font-bold text-sm">{f.t}</div>
                  <div className="text-muted-foreground">{f.d}</div>
                </Card>
              ))}
            </div>
            <div className="bg-emerald text-white rounded-xl px-5 py-4 text-center italic font-medium mt-auto">
              "Toward a water-secure, data-driven, and climate-resilient agriculture."
            </div>
          </div>
        </div>
      </div>
    ),
  },

  // 16 REFERENCES
  {
    id: 16,
    render: () => {
      const cols = [
        {
          h: "IoT Architectures, LoRa & Sensing",
          refs: [
            "Mishra, A.K. et al. \"IoT-based Smart Irrigation System.\" SSRN, 2023.",
            "\"IoT-based Smart Irrigation Control using LoRa.\" ResearchGate, 2022.",
            "\"IoT-enabled smart agriculture for water management.\" Comp. & Electronics in Agri., Elsevier, 2022.",
            "Millán, S. et al. \"Soil Water Status Monitoring with LoRa.\" Sensors / PMC, 2023.",
            "\"Smart sensing technologies in agriculture: a review.\" Elsevier, 2024.",
            "\"IoT-Based Smart Plant Monitoring & Cloud Analytics.\" arXiv, 2024.",
            "\"IoT for Soil Moisture Tensiometer Automation.\" Sensors / PMC, 2022.",
          ],
        },
        {
          h: "Data-Driven Scheduling & Forecasting",
          refs: [
            "\"ML & digital twins in smart irrigation.\" Taylor & Francis, 2024.",
            "\"ML for Crop Water Requirement Prediction.\" DergiPark, 2023.",
            "\"Advances in ML for agricultural water management.\" J. Hydroinformatics, IWA, 2024.",
            "\"Deep learning for irrigation decision-making.\" Elsevier, 2024.",
            "\"Irrigation volume prediction via optimized LSTM.\" Scientific Reports / PMC, 2023.",
            "\"Deep Learning-Based Reference ETo Estimation.\" ETASR, 2023.",
            "\"Daily reference ETo via hybrid PSO-LSTM.\" NCBI, 2024.",
          ],
        },
        {
          h: "Plant Health, Vision & Disease Detection",
          refs: [
            "\"Intelligent framework for crop health surveillance.\" PMC / NCBI, 2024.",
            "\"Lightweight explainable CNN for plant disease.\" Scientific Reports, Nature, 2024.",
            "\"Computer Vision, IoT & Data Fusion for Disease Detection.\" MDPI Agronomy, 2023.",
            "\"Deep learning & computer vision in plant disease: a review.\" AI Review, Springer, 2024.",
            "\"Revolutionizing crop disease detection with deep learning.\" PMC / NCBI, 2024.",
            "\"Comprehensive plant health monitoring.\" NCBI, 2024.",
          ],
        },
      ];
      return (
        <div className="h-full flex flex-col px-16 py-10">
          <SectionTitle kicker="Bibliography" title="References" icon={BookOpen} />
          <div className="grid grid-cols-3 gap-5 flex-1">
            {cols.map((c, i) => (
              <Card key={i} className="flex flex-col">
                <div className="text-emerald font-bold uppercase tracking-wide text-xs mb-3">{c.h}</div>
                <ol className="space-y-2 text-[11px] leading-snug list-decimal list-inside text-muted-foreground">
                  {c.refs.map((r, j) => (
                    <li key={j}>{r}</li>
                  ))}
                </ol>
              </Card>
            ))}
          </div>
          <p className="text-[11px] italic text-muted-foreground mt-3">
            Peer-reviewed sources spanning IoT hardware (LoRa, ESP32, soil moisture sensors),
            ML-based scheduling (LSTM, evapotranspiration forecasting), and computer vision plant
            health monitoring (2022–2024).
          </p>
        </div>
      );
    },
  },
];
