"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Bell,
  Clock,
  Film,
  Send,
  ShieldAlert,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Reveal } from "./MotionPrimitives";

interface ChatScenario {
  id: string;
  chipLabel: string;
  question: string;
  reply: string;
  events: {
    title: string;
    detail: string;
    time: string;
    type: "person" | "alert" | "clip";
  }[];
  alertBanner: string;
}

const SCENARIOS: ChatScenario[] = [
  {
    id: "today",
    chipLabel: "What happened today?",
    question: "What happened today?",
    reply: "Here is your security activity summary for today.",
    alertBanner: "Perimeter notice: Unrecognized vehicle paused at Gate B (14:18)",
    events: [
      {
        title: "Authorized Staff Entry",
        detail: "3 recognized personnel logged at Main Reception",
        time: "08:45 AM",
        type: "person",
      },
      {
        title: "Delivery Parcel Logged",
        detail: "Object & courier detected at Courtyard Gate",
        time: "11:20 AM",
        type: "clip",
      },
      {
        title: "After-Hours Motion Alert",
        detail: "Movement detected near Loading Bay perimeter",
        time: "06:12 PM",
        type: "alert",
      },
    ],
  },
  {
    id: "people",
    chipLabel: "Who entered Reception?",
    question: "Who entered Reception between 9 AM and 12 PM?",
    reply: "2 recognized individuals and 1 visitor were logged at Main Reception.",
    alertBanner: "Face Recognition Log: 2 verified entries · 1 guest badge",
    events: [
      {
        title: "Operations Lead — Verified",
        detail: "Recognized at Camera 01 · Main Lobby",
        time: "09:14 AM",
        type: "person",
      },
      {
        title: "Guest Visitor — Escorted",
        detail: "Clip #08 archived with entry timestamp",
        time: "10:32 AM",
        type: "clip",
      },
    ],
  },
  {
    id: "alerts",
    chipLabel: "Any suspicious activity?",
    question: "Show any suspicious activity alerts.",
    reply: "1 perimeter event was flagged for quick review.",
    alertBanner: "Alert: Restricted courtyard access attempt flagged at 18:12",
    events: [
      {
        title: "Perimeter Zone Alert",
        detail: "Person lingered near Gate C beyond threshold",
        time: "06:12 PM",
        type: "alert",
      },
      {
        title: "12-Second Video Clip Ready",
        detail: "Camera 03 · Courtyard North · Instant playback",
        time: "06:12 PM",
        type: "clip",
      },
    ],
  },useReducedMotion
];

export function MobileExperienceSection() {
  const [selectedId, setSelectedId] = useState<string>("today");
  const shouldReduceMotion = useReducedMotion();
  const activeScenario = SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];

  return (
    <section
      id="mobile-experience"
      className="py-20 lg:py-28 bg-[#F3F9FD] border-y border-[#DCECF8] relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Left: Messaging & Interactive Prompt Selector */}
          <div className="lg:col-span-6">
            <Reveal>
              <span className="inline-block px-3.5 py-1 rounded-full bg-white border border-[#70C9F5]/50 text-xs font-semibold tracking-wider uppercase text-[#38A9E8] mb-4">
                The CamAI Mobile Experience
              </span>
            </Reveal>

            <Reveal delay={0.08}>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#102A43] tracking-tight leading-tight mb-5">
                Your Security System. Just a Conversation Away.
              </h2>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="text-base sm:text-lg text-[#526579] leading-relaxed mb-8">
                CamAI makes surveillance more accessible through an intuitive mobile
                application that allows users to interact with their security system
                using natural-language questions.
              </p>
            </Reveal>

            {/* Interactive Prompt Switcher */}
            <Reveal delay={0.2}>
              <div className="p-6 rounded-2xl bg-white border border-[#DCECF8] camai-card-shadow">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#174A70] mb-3">
                  Try an illustrative question
                </p>
                <div className="flex flex-wrap gap-2.5 mb-5">
                  {SCENARIOS.map((scenario) => {
                    const isSelected = scenario.id === selectedId;
                    return (
                      <button
                        key={scenario.id}
                        type="button"
                        onClick={() => setSelectedId(scenario.id)}
                        className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38A9E8] ${
                          isSelected
                            ? "bg-[#38A9E8] text-white shadow-sm"
                            : "bg-[#F3F9FD] text-[#102A43] hover:bg-[#70C9F5]/20 border border-[#DCECF8]"
                        }`}
                      >
                        {scenario.chipLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm text-[#526579]">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#38A9E8] shrink-0" />
                    <span>Event timestamps</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-[#38A9E8] shrink-0" />
                    <span>Identified individuals</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Film className="w-4 h-4 text-[#38A9E8] shrink-0" />
                    <span>Video clip previews</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-[#38A9E8] shrink-0" />
                    <span>Activity notifications</span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.26}>
              <p className="mt-4 text-xs text-[#526579] flex items-center gap-2">
                <Sparkles className="w-3.5 h-3.5 text-[#38A9E8] shrink-0" />
                <span>
                  Illustrative interface preview showing sample responses — not connected to live CCTV hardware.
                </span>
              </p>
            </Reveal>
          </div>

          {/* Right: Realistic Floating Smartphone Mockup */}
          <div className="lg:col-span-6 flex justify-center">
            <Reveal direction="left" delay={0.15} className="w-full max-w-[390px]">
              <div className="animate-camai-float relative mx-auto rounded-[42px] bg-[#102A43] p-3 shadow-[0_32px_64px_-16px_rgba(16,42,67,0.38)] border-2 border-[#174A70]">
                {/* Speaker / Camera Dynamic Island */}
                <div className="mx-auto w-28 h-5 rounded-full bg-[#091827] mb-2 flex items-center justify-end px-3">
                  <span className="w-2 h-2 rounded-full bg-[#174A70]" />
                </div>

                {/* Inner Phone Screen */}
                <div className="rounded-[32px] bg-white overflow-hidden border border-[#174A70]/30">
                  {/* App Header */}
                  <div className="bg-gradient-to-r from-[#102A43] to-[#174A70] px-5 py-4 text-white flex items-center justify-between">
                    <div>
                      <p className="text-sm font-bold tracking-tight">
                        Cam<span className="text-[#70C9F5]">AI</span> Assistant
                      </p>
                      <p className="text-[11px] text-[#70C9F5]">
                        Illustrative Mobile Interface
                      </p>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-white/10 text-[10px] font-medium text-white border border-white/15">
                      Sample UI
                    </span>
                  </div>

                  {/* Notification Banner */}
                  <div className="px-4 pt-3">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeScenario.id + "-banner"}
                        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center gap-2.5 px-3 py-2 rounded-xl bg-[#F3F9FD] border border-[#70C9F5]/50"
                      >
                        <ShieldAlert className="w-4 h-4 text-[#38A9E8] shrink-0" />
                        <p className="text-[11px] font-medium text-[#102A43] leading-snug">
                          {activeScenario.alertBanner}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Chat Thread */}
                  <div className="p-4 space-y-3 min-h-[370px] bg-gradient-to-b from-white to-[#F3F9FD]/70">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeScenario.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-3"
                      >
                        {/* User Bubble */}
                        <motion.div
                          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ duration: 0.3 }}
                          className="ml-auto max-w-[82%] rounded-2xl rounded-tr-sm bg-[#38A9E8] text-white px-3.5 py-2.5 text-xs sm:text-sm font-medium shadow-xs"
                        >
                          {activeScenario.question}
                        </motion.div>

                        {/* CamAI Response Bubble */}
                        <motion.div
                          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.35, delay: 0.12 }}
                          className="mr-auto max-w-[92%] rounded-2xl rounded-tl-sm bg-white border border-[#DCECF8] p-3.5 shadow-xs space-y-2.5"
                        >
                          <p className="text-xs sm:text-sm font-medium text-[#102A43]">
                            {activeScenario.reply}
                          </p>

                          {/* Event Summary Cards inside chat */}
                          <div className="space-y-2">
                            {activeScenario.events.map((ev, idx) => (
                              <motion.div
                                key={ev.title}
                                initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.3, delay: 0.2 + idx * 0.08 }}
                                className="flex items-start justify-between gap-2 p-2.5 rounded-xl bg-[#F3F9FD] border border-[#DCECF8]"
                              >
                                <div className="flex items-start gap-2 min-w-0">
                                  <div className="w-7 h-7 rounded-lg bg-white border border-[#DCECF8] flex items-center justify-center text-[#38A9E8] shrink-0 mt-0.5">
                                    {ev.type === "person" ? (
                                      <UserCheck className="w-3.5 h-3.5" />
                                    ) : ev.type === "alert" ? (
                                      <Bell className="w-3.5 h-3.5" />
                                    ) : (
                                      <Film className="w-3.5 h-3.5" />
                                    )}
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-xs font-semibold text-[#102A43] truncate">
                                      {ev.title}
                                    </p>
                                    <p className="text-[11px] text-[#526579] leading-snug">
                                      {ev.detail}
                                    </p>
                                  </div>
                                </div>
                                <span className="text-[10px] font-medium text-[#174A70] whitespace-nowrap shrink-0">
                                  {ev.time}
                                </span>
                              </motion.div>
                            ))}
                          </div>

                          {/* Illustrative Video Clip Preview Card */}
                          <div className="rounded-xl bg-[#102A43] p-2.5 text-white flex items-center justify-between">
                            <div className="flex items-center gap-2.5">
                              <div className="w-10 h-8 rounded-lg bg-[#174A70] border border-[#70C9F5]/40 flex items-center justify-center">
                                <Film className="w-4 h-4 text-[#70C9F5]" />
                              </div>
                              <div>
                                <p className="text-[11px] font-semibold">Clip Preview · Cam 01</p>
                                <p className="text-[10px] text-[#70C9F5]">00:14 summary highlight</p>
                              </div>
                            </div>
                            <span className="px-2 py-0.5 rounded bg-[#38A9E8] text-[10px] font-medium">
                              Sample
                            </span>
                          </div>
                        </motion.div>
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Chat Input Field */}
                  <div className="p-3 bg-white border-t border-[#DCECF8] flex items-center gap-2">
                    <div className="flex-1 px-3.5 py-2 rounded-xl bg-[#F3F9FD] border border-[#DCECF8] text-xs text-[#526579]">
                      Ask CamAI about camera activity...
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        const idx = SCENARIOS.findIndex((s) => s.id === selectedId);
                        setSelectedId(SCENARIOS[(idx + 1) % SCENARIOS.length].id);
                      }}
                      aria-label="Cycle sample query"
                      className="w-9 h-9 rounded-xl bg-[#38A9E8] hover:bg-[#174A70] text-white flex items-center justify-center transition-colors shrink-0"
                    >
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
