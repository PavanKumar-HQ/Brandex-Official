import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { projects } from "@/data/projects";

function getTargetUrl(id: string) {
  if (id === "travel-crm") return "/products/travel-crm";
  if (id === "invoice-builder") return "/products/invoice-builder";
  return `/case-studies/${id}`;
}

function getPreviewMedia(cs: (typeof projects)[0]) {
  if (cs.id === "travel-crm") {
    return (
      <img
        src="/projects/travel-crm/travel-crm-pdf-builder-preview.webp"
        alt={cs.title}
        className="w-full h-full object-cover object-top"
        loading="lazy"
      />
    );
  }
  if (cs.id === "invoice-builder") {
    return (
      <img
        src="/products/invoice-builder/brandex-invoice-builder-dashboard.webp"
        alt={cs.title}
        className="w-full h-full object-cover object-top"
        loading="lazy"
      />
    );
  }
  if (cs.url && cs.url.startsWith("http")) {
    return (
      <img
        src={`https://s.wordpress.com/mshots/v1/${encodeURIComponent(cs.url)}?w=900`}
        alt={cs.title}
        className="w-full h-full object-cover object-top"
        loading="lazy"
      />
    );
  }
  return (
    <div className="w-full h-full flex items-center justify-center p-6 bg-slate-50">
      {cs.logo ? (
        <img src={cs.logo} alt={cs.title} className="max-w-[140px] max-h-20 object-contain" />
      ) : (
        <span className="text-sm font-medium text-slate-400">Brandex Architecture</span>
      )}
    </div>
  );
}

export default function CaseStudiesPreview() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex] || projects[0];
  const isProduct = activeProject.id === "travel-crm" || activeProject.id === "invoice-builder";
  const targetUrl = getTargetUrl(activeProject.id);

  return (
    <section className="py-10 lg:py-14 border-b border-slate-200/70 bg-white" id="case-studies">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-7">
          <div className="max-w-2xl">
            <p className="text-xs font-mono font-semibold uppercase tracking-widest text-[#4f47e6] mb-1.5">
              Case Studies &amp; Products
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
              Results that speak for <span className="text-[#4f47e6]">themselves</span>
            </h2>
          </div>

          <Link
            to="/case-studies"
            className="inline-flex items-center gap-2 self-start md:self-end shrink-0 text-xs sm:text-sm font-semibold text-slate-900 hover:text-[#4f47e6] border border-slate-200 hover:border-[#4f47e6]/40 bg-slate-50/60 hover:bg-white px-4 py-2 rounded-full transition-colors"
          >
            <span>View All Work</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        {/* Mobile Compact Pill Selector */}
        <div className="flex lg:hidden gap-2 overflow-x-auto pb-3 mb-4 scrollbar-none">
          {projects.map((cs, i) => {
            const selected = i === activeIndex;
            return (
              <button
                key={cs.id || cs.title}
                type="button"
                onClick={() => setActiveIndex(i)}
                aria-pressed={selected}
                className={`shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                  selected
                    ? "bg-[#4f47e6] text-white border-[#4f47e6] shadow-xs"
                    : "bg-slate-50 text-slate-700 border-slate-200 hover:border-slate-300"
                }`}
              >
                <span className={`font-mono text-[10px] ${selected ? "text-white/80" : "text-slate-400"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="truncate max-w-[160px]">{cs.title}</span>
              </button>
            );
          })}
        </div>

        {/* Interactive Split-Stage Showcase */}
        <div className="grid lg:grid-cols-12 gap-5 lg:gap-6 items-start">
          {/* Desktop Left: Numbered Interactive Index */}
          <div className="hidden lg:flex lg:col-span-5 flex-col gap-2">
            {projects.map((cs, i) => {
              const selected = i === activeIndex;
              return (
                <button
                  key={cs.id || cs.title}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  aria-pressed={selected}
                  className={`group text-left w-full px-4 py-3 rounded-xl border transition-all duration-150 flex items-center gap-3 cursor-pointer ${
                    selected
                      ? "bg-[#4f47e6]/[0.06] border-[#4f47e6] shadow-2xs"
                      : "bg-white border-slate-200/80 hover:border-slate-300 hover:bg-slate-50/70"
                  }`}
                >
                  <span
                    className={`font-mono text-xs font-bold tabular-nums shrink-0 w-6 h-6 rounded-md flex items-center justify-center transition-colors ${
                      selected
                        ? "bg-[#4f47e6] text-white"
                        : "bg-slate-100 text-slate-500 group-hover:text-slate-800"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <span
                      className={`font-display text-sm font-bold block truncate transition-colors ${
                        selected ? "text-[#4f47e6]" : "text-slate-800 group-hover:text-slate-950"
                      }`}
                    >
                      {cs.title}
                    </span>
                    <span className="text-[11px] font-medium text-slate-500 block truncate">
                      {cs.category}
                    </span>
                  </div>
                  <ChevronRight
                    size={16}
                    className={`shrink-0 transition-all ${
                      selected
                        ? "text-[#4f47e6] translate-x-0.5"
                        : "text-slate-300 group-hover:text-slate-500"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Compact Featured Stage */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeProject.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="rounded-2xl border border-slate-200/90 bg-white overflow-hidden shadow-xs"
              >
                {/* Clean Preview Frame */}
                <div className="aspect-[16/9] max-h-[300px] sm:max-h-[340px] w-full bg-slate-100 border-b border-slate-200/80 relative overflow-hidden">
                  {getPreviewMedia(activeProject)}
                </div>

                {/* Details */}
                <div className="p-4 sm:p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#4f47e6] bg-[#4f47e6]/8 px-2.5 py-0.5 rounded-md">
                      {activeProject.category}
                    </span>
                    {activeProject.result && (
                      <span className="text-xs font-bold text-slate-900 bg-slate-100 px-2.5 py-0.5 rounded-full">
                        {activeProject.result}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display text-lg sm:text-xl font-bold text-slate-900 mb-1.5">
                    {activeProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4 line-clamp-2">
                    {activeProject.description}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-slate-100">
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 font-medium"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <Link
                      to={targetUrl}
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#4f47e6] hover:text-[#4338ca] shrink-0 group"
                    >
                      <span>{isProduct ? "View Product & Pricing" : "View Case Study"}</span>
                      <ArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
