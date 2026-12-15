"use client";

import React from "react";
import { motion, useReducedMotion, type Variants } from "framer-motion";
import {
  Cpu,
  MessageSquareText,
  Radar,
  Camera,
  Smartphone,
  Database,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { INTRO_CAPABILITIES } from "@/data/camaiContent";
import { Reveal, StaggerContainer, StaggerItem } from "./MotionPrimitives";

const capabilityIcons: Record<(typeof INTRO_CAPABILITIES)[number]["id"], LucideIcon> = {
  detection: Radar,
  recognition: Cpu,
  conversational: MessageSquareText,
};

const ENGINE_OUTPUTS = ["People", "Objects", "Timeline"] as const;

/* ------------------------------------------------------------------ */
/* Pipeline animation                                                  */
/* ------------------------------------------------------------------ */

const pipelineVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.18, delayChildren: 0.2 } },
};

const nodeVariants: Variants = {
  hidden: { opacity: 0, y: 12 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

/** Vertical line with a single dot travelling down it: shows data flowing between nodes. */
function FlowConnector({ delay = 0 }: { delay?: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div variants={nodeVariants} className="flex justify-center" aria-hidden="true">
      <div className="relative h-8 w-px bg-[#DCECF8]">
        {!shouldReduceMotion && (
          <motion.span
            className="absolute left-1/2 top-0 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-[#38A9E8]"
            animate={{ y: [0, 26], opacity: [0, 1, 1, 0] }}
            transition={{
              duration: 1.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay,
              times: [0, 0.2, 0.8, 1],
            }}
          />
        )}
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Section                                                             */
/* ------------------------------------------------------------------ */

export function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden border-y border-[#DCECF8] bg-[#F3F9FD] py-20 lg:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-camai-dots opacity-40" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: intro + capabilities */}
          <div className="lg:col-span-6">
            <Reveal>
              <span className="mb-4 inline-block rounded-full border border-[#70C9F5]/50 bg-white px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#38A9E8]">
                Introducing CamAI
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2
                id="about-heading"
                className="mb-5 text-3xl font-bold leading-tight tracking-tight text-[#102A43] sm:text-4xl"
              >
                Meet CamAI. Intelligence Behind Every Camera.
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="mb-8 text-base leading-relaxed text-[#526579] sm:text-lg">
                CamAI is an intelligent security solution that integrates AI-powered
                video analysis with an interactive mobile application. It helps
                security teams understand what is happening, identify important
                events, and retrieve relevant information without manually reviewing
                hours of footage.
              </p>
            </Reveal>

            <StaggerContainer className="space-y-4">
              {INTRO_CAPABILITIES.map((cap) => {
                const Icon = capabilityIcons[cap.id];
                return (
                  <StaggerItem key={cap.id}>
                    <div className="group relative flex items-start gap-4 overflow-hidden rounded-2xl border border-[#DCECF8] bg-white p-5 transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-0.5 hover:border-[#70C9F5] hover:shadow-[0_8px_24px_-12px_rgba(16,42,67,0.18)] motion-reduce:transform-none motion-reduce:transition-none">
                      {/* Accent bar slides in on hover */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-[#38A9E8] transition-transform duration-300 ease-out group-hover:scale-y-100"
                      />
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#DCECF8] bg-[#F3F9FD] text-[#38A9E8] transition-colors duration-300 group-hover:border-[#38A9E8] group-hover:bg-[#38A9E8] group-hover:text-white">
                        <Icon
                          className="h-5 w-5 transition-transform duration-300 ease-out group-hover:scale-110 motion-reduce:transform-none"
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <h3 className="mb-1 text-lg font-semibold text-[#102A43]">{cap.title}</h3>
                        <p className="text-sm leading-relaxed text-[#526579] sm:text-base">
                          {cap.description}
                        </p>
                      </div>
                    </div>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>
          </div>

          {/* Right column: camera → AI engine → mobile app */}
          <div className="lg:col-span-6">
            <Reveal direction="left" delay={0.15}>
              <figure className="relative overflow-hidden rounded-3xl border border-[#DCECF8] bg-white p-6 shadow-[0_1px_2px_rgba(16,42,67,0.04),0_12px_32px_-16px_rgba(16,42,67,0.16)] sm:p-8">
                <figcaption className="mb-6 flex items-center justify-between border-b border-[#EEF5FB] pb-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#38A9E8]">
                      Connected Architecture
                    </p>
                    <h3 className="text-lg font-semibold text-[#102A43]">
                      Cameras, AI Engine &amp; Mobile App
                    </h3>
                  </div>
                  <span className="rounded-full border border-[#DCECF8] bg-[#F3F9FD] px-3 py-1 text-xs font-medium text-[#174A70]">
                    End-to-End Flow
                  </span>
                </figcaption>

                <motion.ol
                  className="space-y-5"
                  variants={shouldReduceMotion ? undefined : pipelineVariants}
                  initial={shouldReduceMotion ? false : "hidden"}
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.4 }}
                >
                  {/* 1. Cameras */}
                  <motion.li
                    variants={nodeVariants}
                    className="flex items-center gap-4 rounded-2xl border border-[#DCECF8] bg-[#F3F9FD] p-4 transition-colors duration-300 hover:border-[#70C9F5]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#102A43] text-[#70C9F5]">
                      <Camera className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#102A43]">1. Surveillance Cameras</p>
                        <span className="inline-flex items-center gap-1.5 rounded border border-[#DCECF8] bg-white px-2 py-0.5 text-[11px] font-medium text-[#38A9E8]">
                          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-[#38A9E8] opacity-60 motion-safe:animate-ping" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#38A9E8]" />
                          </span>
                          Live Feeds
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#526579] sm:text-sm">
                        Multi-angle video streams captured continuously across entrances and zones.
                      </p>
                    </div>
                  </motion.li>

                  <FlowConnector />

                  {/* 2. Intelligence engine (solid navy, no gradient) */}
                  <motion.li
                    variants={nodeVariants}
                    className="rounded-2xl bg-[#102A43] p-5 text-white"
                  >
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#70C9F5]/30 bg-white/5 text-[#70C9F5]">
                          <Cpu className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold">2. CamAI Intelligence Engine</p>
                          <p className="text-xs text-[#70C9F5]">
                            Detection · Recognition · Event Indexing
                          </p>
                        </div>
                      </div>
                      <Database className="h-5 w-5 shrink-0 text-[#70C9F5]/80" aria-hidden="true" />
                    </div>

                    <ul className="grid grid-cols-3 gap-2 pt-2">
                      {ENGINE_OUTPUTS.map((chip) => (
                        <li
                          key={chip}
                          className="cursor-default rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-center text-xs font-medium text-white/90 transition-colors duration-200 hover:border-[#70C9F5]/50 hover:bg-white/10 hover:text-white"
                        >
                          {chip}
                        </li>
                      ))}
                    </ul>
                  </motion.li>

                  <FlowConnector delay={0.7} />

                  {/* 3. Mobile app */}
                  <motion.li
                    variants={nodeVariants}
                    className="group flex items-center gap-4 rounded-2xl border border-[#70C9F5]/50 bg-[#F3F9FD] p-4 transition-colors duration-300 hover:border-[#38A9E8]"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#38A9E8] text-white">
                      <Smartphone className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-semibold text-[#102A43]">3. CamAI Mobile App</p>
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#174A70]">
                          Ask &amp; Review
                          <ArrowRight
                            className="h-3 w-3 text-[#38A9E8] transition-transform duration-300 ease-out group-hover:translate-x-1 motion-reduce:transform-none"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#526579] sm:text-sm">
                        Natural-language questions, instant alerts, event summaries, and clip retrieval.
                      </p>
                    </div>
                  </motion.li>
                </motion.ol>
              </figure>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}