import { Suspense } from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { CONTACT_INFO, NAV_LINKS, SERVICES_FEATURES } from "@/data/camaiContent";
import { CamAILogo } from "./CamAILogo";
import { BackToTopButton } from "./BackToTopButton";
import { CopyrightYear } from "./CopyrightYear";

export function Footer() {
  return (
    <footer className="bg-[#0B1E30] text-white border-t border-[#174A70]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-4">
            <CamAILogo variant="light" size="md" />
            <p className="text-sm font-medium text-[#70C9F5]">
              CamAI — Intelligent Protection, Anytime.
            </p>
            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Transforming traditional CCTV surveillance into an AI-powered,
              conversational security ecosystem built in Rwanda.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#70C9F5] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#70C9F5] mb-4">
              Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES_FEATURES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className="text-white/75 hover:text-white transition-colors"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-[#70C9F5] mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-white/80">
              <li>
                <a
                  href={CONTACT_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#70C9F5] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#70C9F5] shrink-0" />
                  <span>{CONTACT_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 hover:text-[#70C9F5] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#70C9F5] shrink-0" />
                  <span>{CONTACT_INFO.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#70C9F5] shrink-0" />
                <span>{CONTACT_INFO.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/60">
            &copy;{" "}
            <Suspense fallback={null}>
              <CopyrightYear />
            </Suspense>{" "}
            CamAI. All rights reserved.
          </p>

          <BackToTopButton />
        </div>
      </div>
    </footer>
  );
}
