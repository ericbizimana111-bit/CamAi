"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Bell,
  Camera,
  CheckCircle2,
  Eye,
  Scan,
  ShieldAlert,
  UserCheck,
  Briefcase,
  Car,
} from "lucide-react";
import { Reveal } from "./MotionPrimitives";

type DetectionMode = "all" | "person" | "object" | "alert";

interface DetectionTarget {
  id: string;
  label: string;
  confidence: string;
  category: "person" | "object" | "alert";
  boxClass: string;
  timestamp: string;
  eventTitle: string;
  eventDetail: string;
}

const DETECTION_TARGETS: DetectionTarget[] = [
  {
    id: "visitor",
    label: "Person · Visitor #04",
    confidence: "98%",
    category: "person",
    boxClass: "left-[16%] top-[34%] w-[15%] h-[42%]",
    timestamp: "10:14:08",
    eventTitle: "Person Identified at Plaza Walk",
    eventDetail: "Individual entered courtyard zone and moved toward main lobby.",
  },
  {
    id: "bag",
    label: "Object · Briefcase",
    confidence: "95%",
    category: "object",
    boxClass: "left-[29%] top-[61%] w-[8%] h-[13%]",
    timestamp: "10:14:11",
    eventTitle: "Carried Object Classified",
    eventDetail: "Briefcase tracked alongside Visitor #04 without unattended alert.",
  },
  {
    id: "staff",
    label: "Staff · Verified ID",
    confidence: "99%",
    category: "person",
    boxClass: "left-[53%] top-[36%] w-[13%] h-[38%]",
    timestamp: "10:14:19",
    eventTitle: "Authorized Personnel Logged",
    eventDetail: "Security officer patrolled East Corridor checkpoint.",
  },
  {
    id: "vehicle",
    label: "Restricted Perimeter · Vehicle",
    confidence: "96%",
    category: "alert",
    boxClass: "left-[72%] top-[43%] w-[20%] h-[25%]",
    timestamp: "10:14:27",
    eventTitle: "Perimeter Zone Notice",
    eventDetail: "Unscheduled vehicle paused near Service Gate B for 18 seconds.",
  },
];

export function InteractivePreviewSection() {
  const [mode, setMode] = useState<DetectionMode>("all");
  const [hoveredTargetId, setHoveredTargetId] = useState<string | null>(null);
  const [sceneHovered, setSceneHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const visibleTargets = DETECTION_TARGETS.filter(
    (t) => mode === "all" || t.category === mode
  );

  const activeTarget =
    DETECTION_TARGETS.find((t) => t.id === hoveredTargetId) ?? visibleTargets[0];

  return (
    <section
      id="preview"
      className="py-20 lg:py-28 bg-white relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F3F9FD] border border-[#70C9F5]/60 text-xs font-semibold tracking-wider uppercase text-[#38A9E8] mb-4">
              <Eye className="w-3.5 h-3.5" />
              Interactive Product Preview
            </span>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#102A43] tracking-tight mb-4">
              See Intelligence in Action.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="text-base sm:text-lg text-[#526579] leading-relaxed">
              Hover over the surveillance frame or switch detection filters to preview
              how CamAI identifies people, objects, and perimeter events in real time.
            </p>
          </Reveal>
        </div>

        {/* Interactive Console Container */}
        <Reveal delay={0.18}>
          <div className="rounded-3xl bg-[#F3F9FD] border border-[#DCECF8] p-4 sm:p-6 lg:p-8 camai-card-shadow">
            {/* Filter Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    { id: "all", label: "All Detections", icon: Scan },
                    { id: "person", label: "People", icon: UserCheck },
                    { id: "object", label: "Objects", icon: Briefcase },
                    { id: "alert", label: "Perimeter Alert", icon: ShieldAlert },
                  ] as const
                ).map((tab) => {
                  const Icon = tab.icon;
                  const active = mode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setMode(tab.id);
                        setHoveredTargetId(null);
                      }}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38A9E8] ${
                        active
                          ? "bg-[#102A43] text-white shadow-sm"
                          : "bg-white text-[#526579] hover:text-[#102A43] border border-[#DCECF8]"
                      }`}
                    >
                      <Icon className="w-4 h-4 text-[#70C9F5]" />
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2 text-xs font-medium text-[#174A70] bg-white px-3.5 py-2 rounded-xl border border-[#DCECF8]">
                <span className="w-2 h-2 rounded-full bg-[#38A9E8] animate-pulse" />
                <span>Illustrative Simulation · Hover scene to inspect</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left 8 Cols: Surveillance Scene + Bounding Boxes + Scan Line */}
              <div
                onMouseEnter={() => setSceneHovered(true)}
                onMouseLeave={() => setSceneHovered(false)}
                className="lg:col-span-8 relative rounded-2xl overflow-hidden bg-[#102A43] border-2 border-[#174A70] min-h-[340px] sm:min-h-[420px] group cursor-crosshair"
              >
                {/* Detailed Architectural Plaza CCTV Scene */}
                <svg
                  viewBox="0 0 800 450"
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.015]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-label="Illustrative commercial plaza surveillance scene for CamAI detection preview"
                >
                  <defs>
                    <linearGradient id="skyPlaza" x1="0" y1="0" x2="800" y2="260" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#1B4F78" />
                      <stop offset="100%" stopColor="#0E253B" />
                    </linearGradient>
                    <linearGradient id="plazaFloor" x1="400" y1="255" x2="400" y2="450" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#133350" />
                      <stop offset="100%" stopColor="#091827" />
                    </linearGradient>
                    <linearGradient id="glassReflect" x1="60" y1="55" x2="520" y2="255" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#70C9F5" stopOpacity="0.22" />
                      <stop offset="50%" stopColor="#38A9E8" stopOpacity="0.08" />
                      <stop offset="100%" stopColor="#174A70" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>

                  <rect width="800" height="258" fill="url(#skyPlaza)" />
                  <rect y="258" width="800" height="192" fill="url(#plazaFloor)" />

                  {/* Perspective Plaza Paving Lines */}
                  <line x1="0" y1="258" x2="800" y2="258" stroke="#70C9F5" strokeOpacity="0.3" strokeWidth="1.5" />
                  <line x1="400" y1="258" x2="20" y2="450" stroke="#70C9F5" strokeOpacity="0.1" />
                  <line x1="400" y1="258" x2="220" y2="450" stroke="#70C9F5" strokeOpacity="0.1" />
                  <line x1="400" y1="258" x2="560" y2="450" stroke="#70C9F5" strokeOpacity="0.1" />
                  <line x1="400" y1="258" x2="770" y2="450" stroke="#70C9F5" strokeOpacity="0.1" />
                  <line x1="0" y1="335" x2="800" y2="335" stroke="#70C9F5" strokeOpacity="0.08" />

                  {/* Modern Glass Commercial Building */}
                  <rect x="44" y="48" width="485" height="210" rx="4" fill="url(#glassReflect)" stroke="#70C9F5" strokeOpacity="0.32" />
                  {[125, 206, 287, 368, 449].map((x) => (
                    <line key={x} x1={x} y1="48" x2={x} y2="258" stroke="#70C9F5" strokeOpacity="0.2" strokeWidth="1.5" />
                  ))}
                  <line x1="44" y1="125" x2="529" y2="125" stroke="#70C9F5" strokeOpacity="0.18" />
                  <line x1="44" y1="195" x2="529" y2="195" stroke="#70C9F5" strokeOpacity="0.18" />

                  {/* Entrance Canopy & Doors */}
                  <rect x="246" y="190" width="84" height="68" fill="#0B1E30" fillOpacity="0.7" stroke="#70C9F5" strokeOpacity="0.45" />
                  <rect x="234" y="182" width="108" height="9" rx="2" fill="#70C9F5" fillOpacity="0.35" />

                  {/* Architectural Planters & Service Gate */}
                  <rect x="556" y="148" width="212" height="110" rx="4" fill="#0E2438" stroke="#70C9F5" strokeOpacity="0.2" />
                  <line x1="556" y1="205" x2="768" y2="205" stroke="#38A9E8" strokeOpacity="0.3" strokeDasharray="6 6" />

                  {/* Subject 1: Visitor Walking */}
                  <g transform="translate(154, 162)">
                    <ellipse cx="32" cy="176" rx="20" ry="6" fill="#050D15" fillOpacity="0.55" />
                    <circle cx="32" cy="18" r="13" fill="#70C9F5" fillOpacity="0.82" />
                    <path
                      d="M12 46C12 37 21 33 32 33C43 33 52 37 52 46L57 98L45 100L41 168H23L19 100L7 98L12 46Z"
                      fill="#70C9F5"
                      fillOpacity="0.55"
                    />
                  </g>

                  {/* Subject 2: Briefcase */}
                  <g transform="translate(236, 276)">
                    <rect x="0" y="6" width="44" height="32" rx="5" fill="#38A9E8" fillOpacity="0.72" stroke="#FFFFFF" strokeOpacity="0.5" />
                    <path d="M14 6V2C14 0.9 14.9 0 16 0H28C29.1 0 30 0.9 30 2V6" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2" />
                  </g>

                  {/* Subject 3: Staff Officer */}
                  <g transform="translate(446, 170) scale(0.92)">
                    <ellipse cx="32" cy="172" rx="18" ry="5" fill="#050D15" fillOpacity="0.5" />
                    <circle cx="32" cy="18" r="13" fill="#FFFFFF" fillOpacity="0.65" />
                    <path
                      d="M12 46C12 37 21 33 32 33C43 33 52 37 52 46L56 98L44 100L41 165H23L20 100L8 98L12 46Z"
                      fill="#FFFFFF"
                      fillOpacity="0.38"
                    />
                  </g>

                  {/* Subject 4: Sedan near Service Gate */}
                  <g transform="translate(585, 204)">
                    <ellipse cx="72" cy="86" rx="68" ry="10" fill="#050D15" fillOpacity="0.6" />
                    <path
                      d="M18 42L36 16C40 10 47 7 55 7H98C107 7 114 11 119 18L134 42H144C150 42 154 46 154 52V68C154 73 150 77 144 77H12C6 77 2 73 2 68V52C2 46 6 42 12 42H18Z"
                      fill="#38A9E8"
                      fillOpacity="0.38"
                      stroke="#70C9F5"
                      strokeOpacity="0.65"
                      strokeWidth="1.5"
                    />
                    <circle cx="36" cy="77" r="11" fill="#102A43" stroke="#70C9F5" strokeWidth="2" />
                    <circle cx="118" cy="77" r="11" fill="#102A43" stroke="#70C9F5" strokeWidth="2" />
                  </g>
                </svg>

                {/* Subtle dark vignette for HUD contrast */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#091827]/75 via-[#102A43]/10 to-[#091827]/45 pointer-events-none"
                />

                {/* Animated Scanning Line */}
                {!shouldReduceMotion && (
                  <div
                    aria-hidden="true"
                    className={`animate-camai-scan absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-[#70C9F5]/40 to-transparent border-b-2 border-[#70C9F5] pointer-events-none transition-opacity duration-300 ${
                      sceneHovered ? "opacity-100" : "opacity-65"
                    }`}
                  />
                )}

                {/* Top Camera Overlay Bar */}
                <div className="relative z-10 flex items-center justify-between p-4 text-white text-xs">
                  <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#102A43]/80 backdrop-blur-sm border border-[#70C9F5]/30">
                    <Camera className="w-3.5 h-3.5 text-[#70C9F5]" />
                    <span className="font-semibold">CAM-04 · COURTYARD PLAZA</span>
                  </div>
                  <div className="px-3 py-1.5 rounded-lg bg-[#102A43]/80 backdrop-blur-sm border border-[#70C9F5]/30 font-medium text-[#70C9F5]">
                    {visibleTargets.length} Active Detections
                  </div>
                </div>

                {/* Detection Bounding Boxes */}
                {visibleTargets.map((target) => {
                  const isHighlighted =
                    hoveredTargetId === target.id ||
                    (hoveredTargetId === null && sceneHovered);
                  const isAlert = target.category === "alert";

                  return (
                    <button
                      key={target.id}
                      type="button"
                      onMouseEnter={() => setHoveredTargetId(target.id)}
                      onFocus={() => setHoveredTargetId(target.id)}
                      onClick={() => setHoveredTargetId(target.id)}
                      aria-label={`Inspect detection: ${target.label}`}
                      className={`absolute ${target.boxClass} rounded-lg transition-all duration-300 text-left focus:outline-none ${
                        isAlert
                          ? "border-2 border-[#70C9F5] bg-[#38A9E8]/20"
                          : "border-2 border-[#70C9F5] bg-[#70C9F5]/12"
                      } ${
                        isHighlighted
                          ? "scale-[1.03] shadow-[0_0_24px_rgba(112,201,245,0.55)] opacity-100"
                          : "opacity-85 hover:opacity-100"
                      }`}
                    >
                      <span className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-white" />
                      <span className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-white" />

                      <span
                        className={`absolute -top-7 left-0 inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md text-[10px] sm:text-[11px] font-semibold whitespace-nowrap shadow ${
                          isAlert
                            ? "bg-[#102A43] text-[#70C9F5] border border-[#70C9F5]"
                            : "bg-[#38A9E8] text-white"
                        }`}
                      >
                        {target.category === "alert" && <Car className="w-3 h-3" />}
                        {target.label} · {target.confidence}
                      </span>
                    </button>
                  );
                })}

                {/* Floating Event Notification Toast inside Viewport */}
                <motion.div
                  key={activeTarget.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="absolute bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-10 flex items-start gap-3 p-3.5 rounded-xl bg-[#102A43]/90 backdrop-blur-md border border-[#70C9F5]/40 text-white shadow-lg"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#38A9E8] flex items-center justify-center shrink-0">
                    <Bell className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#70C9F5]">
                      Event Triggered · {activeTarget.timestamp}
                    </p>
                    <p className="text-xs sm:text-sm font-medium text-white mt-0.5">
                      {activeTarget.eventTitle}
                    </p>
                  </div>
                </motion.div>
              </div>

              {/* Right 4 Cols: Synchronized Live-Style Event Timeline */}
              <div className="lg:col-span-4 rounded-2xl bg-white border border-[#DCECF8] p-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#F3F9FD]">
                    <div className="flex items-center gap-2">
                      <Activity className="w-4 h-4 text-[#38A9E8]" />
                      <h3 className="text-sm font-semibold text-[#102A43]">
                        Event Timeline Preview
                      </h3>
                    </div>
                    <span className="text-[11px] font-medium text-[#38A9E8]">
                      Auto-Indexed
                    </span>
                  </div>

                  <div className="space-y-3">
                    {DETECTION_TARGETS.map((target) => {
                      const isSelected = activeTarget.id === target.id;
                      return (
                        <button
                          key={target.id}
                          type="button"
                          onClick={() => setHoveredTargetId(target.id)}
                          onMouseEnter={() => setHoveredTargetId(target.id)}
                          className={`w-full text-left p-3.5 rounded-xl border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38A9E8] ${
                            isSelected
                              ? "bg-[#F3F9FD] border-[#38A9E8] shadow-xs"
                              : "bg-white border-[#DCECF8] hover:border-[#70C9F5]"
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <span className="text-xs font-semibold text-[#102A43]">
                              {target.eventTitle}
                            </span>
                            <span className="text-[11px] font-medium text-[#38A9E8] tabular-nums">
                              {target.timestamp}
                            </span>
                          </div>
                          <p className="text-xs text-[#526579] leading-relaxed">
                            {target.eventDetail}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="mt-5 pt-4 border-t border-[#F3F9FD] flex items-center gap-2 text-xs text-[#526579]">
                  <CheckCircle2 className="w-4 h-4 text-[#38A9E8] shrink-0" />
                  <span>
                    Select any timeline entry to highlight its detection frame.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
