"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  Bell,
  Camera,
  CheckCircle2,
  Play,
  Scan,
  ShieldCheck,
  UserCheck,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Camera feed config                                                  */
/* ------------------------------------------------------------------ */

/**
 * Real photos, loaded from Unsplash (free under the Unsplash License).
 * Swap ACTIVE_FEED to try another one. Requires images.unsplash.com in
 * next.config `images.remotePatterns`.
 */
const FEED_OPTIONS = {
  hallway: {
    // Downloaded from Unsplash into /public/images (loads fast, no network dependency)
    src: "/images/camai-hero-feed.jpg",
    alt: "People walking along an indoor hallway",
    credit: { name: "Filippo Cesarini", url: "https://unsplash.com/photos/people-walking-on-hallway-during-daytime-cBsoLJpkwsI" },
  },
  arcade: {
    src: "https://images.unsplash.com/photo-1587834275931-47af75fd7a25?auto=format&fit=crop&w=1200&q=80",
    alt: "People walking through a covered building arcade",
    credit: { name: "Claudia Owczarek", url: "https://unsplash.com/photos/people-walking-inside-building-during-daytime-tKuL26iUfbQ" },
  },
} as const;

const ACTIVE_FEED: keyof typeof FEED_OPTIONS = "hallway";
const FEED_IMAGE = FEED_OPTIONS[ACTIVE_FEED];

/**
 * Detection boxes drawn over the photo. Positions are percentages of the frame,
 * so after you add your photo, adjust left/top/width/height until each box
 * sits on the right person or object.
 */
type Detection = {
  id: string;
  label: string;
  confidence?: number;
  variant: "primary" | "secondary" | "object";
  box: { left: number; top: number; width: number; height: number };
};

const DETECTIONS: Detection[] = [
  { id: "p1", label: "Visitor", confidence: 98, variant: "primary", box: { left: 22, top: 30, width: 16, height: 48 } },
  { id: "p2", label: "Verified Staff", confidence: 96, variant: "secondary", box: { left: 58, top: 34, width: 14, height: 42 } },
  { id: "o1", label: "Bag", variant: "object", box: { left: 34, top: 60, width: 8, height: 12 } },
];

const EASE = [0.22, 1, 0.36, 1] as const;

/* ------------------------------------------------------------------ */
/* Small pieces                                                        */
/* ------------------------------------------------------------------ */

/** Live CCTV-style timestamp. Renders after mount to avoid a hydration mismatch. */
function LiveTimestamp() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!now) return <span className="tabular-nums">--:--:--</span>;

  const date = now.toLocaleDateString("en-CA"); // YYYY-MM-DD
  const time = now.toLocaleTimeString("en-GB", { hour12: false });
  return (
    <span className="tabular-nums">
      {date} {time}
    </span>
  );
}

function DetectionBox({ d, index }: { d: Detection; index: number }) {
  const styles = {
    primary: { frame: "border-2 border-[#70C9F5]", tag: "bg-[#38A9E8] text-white" },
    secondary: { frame: "border-2 border-white/80", tag: "bg-[#102A43] text-white border border-white/30" },
    object: { frame: "border border-dashed border-[#70C9F5]", tag: "bg-[#102A43] text-[#70C9F5] border border-[#70C9F5]/40" },
  }[d.variant];

  const tagBelow = d.variant === "object";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 1.06 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.35, delay: 0.8 + index * 0.2, ease: EASE }}
      className={`absolute rounded-sm ${styles.frame}`}
      style={{
        left: `${d.box.left}%`,
        top: `${d.box.top}%`,
        width: `${d.box.width}%`,
        height: `${d.box.height}%`,
      }}
    >
      <span
        className={`absolute left-[-2px] whitespace-nowrap rounded-sm px-1.5 py-0.5 font-mono text-[10px] font-medium ${styles.tag} ${
          tagBelow ? "top-full mt-1" : "bottom-full mb-1"
        }`}
      >
        {d.label}
        {d.confidence !== undefined && <span className="opacity-80"> {d.confidence}%</span>}
      </span>
    </motion.div>
  );
}

const PILLARS = [
  { icon: Camera, label: "AI Camera Feeds" },
  { icon: Scan, label: "Object & Face AI" },
  { icon: ShieldCheck, label: "Mobile Chat Control" },
] as const;

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function HeroSection() {
  const reduce = useReducedMotion();

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 12 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.5, delay: reduce ? 0 : delay, ease: EASE },
  });

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-[#DCECF8] bg-[#F7FBFE] pb-20 pt-28 lg:pb-28 lg:pt-36"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: message & CTAs */}
          <div className="lg:col-span-6">
            <motion.p
              {...fadeUp(0)}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#DCECF8] bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#174A70]"
            >
              <span className="h-1.5 w-1.5 " aria-hidden="true" />
              AI-powered security
            </motion.p>

            <motion.h1
              id="hero-heading"
              {...fadeUp(0.08)}
              className="mb-6 text-4xl font-bold leading-[1.12] tracking-tight text-[#102A43] sm:text-5xl xl:text-[3.4rem]"
            >
              See beyond surveillance.
              <span className="block text-[#38A9E8]">Experience intelligent security.</span>
            </motion.h1>

            <motion.p
              {...fadeUp(0.16)}
              className="mb-8 max-w-xl text-base leading-relaxed text-[#526579] sm:text-lg"
            >
              CamAI turns traditional CCTV into intelligent security. Detect incidents in
              real time, recognize people and objects, track events, and talk to your
              security system through a simple mobile app.
            </motion.p>

            <motion.div {...fadeUp(0.24)} className="flex flex-wrap items-center gap-3">
              <a
                href="#about"
                className="group relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-[#102A43] px-6 py-3.5 text-base font-medium text-white transition-[background-color,transform] duration-200 ease-out hover:bg-[#174A70] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38A9E8] focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                Explore CamAI
                <span className="relative flex h-4 w-4 overflow-hidden" aria-hidden="true">
                  {/* Arrow slides out, a new one slides in */}
                  <ArrowRight className="absolute h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-5 motion-reduce:transition-none" />
                  <ArrowRight className="absolute h-4 w-4 -translate-x-5 transition-transform duration-300 ease-out group-hover:translate-x-0 motion-reduce:transition-none" />
                </span>
              </a>

              <a
                href="#how-it-works"
                className="group inline-flex items-center gap-2.5 rounded-xl border border-[#DCECF8] bg-white px-6 py-3.5 text-base font-medium text-[#102A43] transition-[border-color,transform] duration-200 ease-out hover:border-[#38A9E8] active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38A9E8] focus-visible:ring-offset-2 motion-reduce:transition-none"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full border border-[#DCECF8] text-[#38A9E8] transition-[background-color,border-color,color,transform] duration-200 group-hover:scale-110 group-hover:border-[#38A9E8] group-hover:bg-[#38A9E8] group-hover:text-white motion-reduce:transform-none">
                  <Play className="ml-0.5 h-3 w-3 fill-current" aria-hidden="true" />
                </span>
                How it works
              </a>
            </motion.div>

            <motion.ul
              {...fadeUp(0.32)}
              className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-[#DCECF8] pt-8"
            >
              {PILLARS.map(({ icon: Icon, label }) => (
                <li key={label} className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#DCECF8] bg-white text-[#38A9E8]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span className="text-xs font-medium leading-tight text-[#102A43] sm:text-sm">{label}</span>
                </li>
              ))}
            </motion.ul>
          </div>

          {/* Right column: live camera feed */}
          <motion.div
            initial={{ opacity: 0, y: reduce ? 0 : 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: reduce ? 0 : 0.2, ease: EASE }}
            className="relative lg:col-span-6"
          >
            <div className="relative mx-auto max-w-[580px]">
              <div className="rounded-2xl border border-[#DCECF8] bg-white p-3 shadow-[0_1px_2px_rgba(16,42,67,0.05),0_16px_40px_-20px_rgba(16,42,67,0.25)] sm:p-4">
                {/* Feed header */}
                <div className="mb-3 flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-red-500 motion-safe:animate-pulse" aria-hidden="true" />
                    <span className="text-xs font-semibold tracking-wide text-[#102A43]">CAM-01 · Main entrance</span>
                  </div>
                  <span className="rounded-md border border-[#DCECF8] px-2 py-0.5 text-[11px] font-medium text-[#174A70]">
                    AI vision active
                  </span>
                </div>

                {/* Camera frame with real photo */}
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-[#0C2034]">
                  <Image
                    src={FEED_IMAGE.src}
                    alt={FEED_IMAGE.alt}
                    fill
                    priority
                    // Remote photos are already resized by Unsplash's CDN, so the
                    // browser loads them directly instead of via the Next.js optimizer.
                    unoptimized={FEED_IMAGE.src.startsWith("http")}
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-cover saturate-[0.85]"
                  />

                  {/* Real CCTV-style overlay text */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between p-3 font-mono text-[11px] text-white [text-shadow:0_1px_2px_rgba(0,0,0,0.8)]">
                    <span className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-500" aria-hidden="true" />
                      REC
                    </span>
                    <LiveTimestamp />
                  </div>

                  {DETECTIONS.map((d, i) => (
                    <DetectionBox key={d.id} d={d} index={i} />
                  ))}

                  {/* Status strip */}
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-lg bg-[#102A43]/85 px-3 py-2 text-[11px] text-white">
                    <span className="flex items-center gap-1.5">
                      <Activity className="h-3.5 w-3.5 text-[#70C9F5]" aria-hidden="true" />
                      Event indexing active
                    </span>
                    <span className="font-medium text-[#70C9F5]">
                      {DETECTIONS.filter((d) => d.variant !== "object").length} people tracked
                    </span>
                  </div>
                </div>

                <p className="mt-2 px-1 text-right text-[10px] text-[#8296A8]">
                  Photo:{" "}
                  <a
                    href={FEED_IMAGE.credit.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline-offset-2 hover:text-[#174A70] hover:underline"
                  >
                    {FEED_IMAGE.credit.name} / Unsplash
                  </a>
                </p>
              </div>

              {/* Event notification */}
              <motion.div
                initial={{ opacity: 0, x: reduce ? 0 : -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: reduce ? 0 : 1.3, ease: EASE }}
                className="absolute -left-6 top-20 hidden max-w-[230px] items-center gap-3 rounded-xl border border-[#DCECF8] bg-white px-3.5 py-2.5 shadow-[0_12px_28px_-12px_rgba(16,42,67,0.25)] sm:flex"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F3F9FD] text-[#38A9E8]">
                  <Bell className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#102A43]">Event logged</p>
                  <p className="text-[11px] leading-snug text-[#526579]">Visitor entered Gate A · 09:42</p>
                </div>
              </motion.div>

              {/* Mobile app preview */}
              <motion.div
                initial={{ opacity: 0, y: reduce ? 0 : 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: reduce ? 0 : 1.5, ease: EASE }}
                className="mt-5 w-full rounded-[22px] border border-[#174A70] bg-[#102A43] p-1.5 shadow-[0_20px_40px_-16px_rgba(16,42,67,0.4)] sm:absolute sm:-bottom-10 sm:-right-5 sm:mt-0 sm:w-[235px]"
              >
                <div className="overflow-hidden rounded-[17px] bg-white">
                  <div className="flex items-center justify-between bg-[#102A43] px-3.5 py-2.5 text-white">
                    <span className="text-xs font-semibold">CamAI</span>
                    <span className="text-[10px] text-[#70C9F5]">Online</span>
                  </div>
                  <div className="space-y-2.5 bg-[#F7FBFE] p-3">
                    <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm bg-[#38A9E8] px-2.5 py-1.5 text-[11px] font-medium text-white">
                      Who entered Gate A?
                    </div>
                    <div className="mr-auto max-w-[92%] rounded-xl rounded-tl-sm border border-[#DCECF8] bg-white px-2.5 py-2 text-[11px] text-[#102A43]">
                      <div className="mb-1 flex items-center gap-1.5 font-semibold text-[#174A70]">
                        <UserCheck className="h-3.5 w-3.5 text-[#38A9E8]" aria-hidden="true" />
                        2 people at 09:42
                      </div>
                      <p className="leading-snug text-[#526579]">1 verified staff member and 1 visitor.</p>
                      <div className="mt-1.5 flex items-center gap-1 text-[10px] font-medium text-[#174A70]">
                        <CheckCircle2 className="h-3 w-3 text-[#38A9E8]" aria-hidden="true" />
                        Clip #14 attached
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}