"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Brain, Database, Workflow,
  Zap, BarChart3, RefreshCw, Search, Target, ShieldCheck,
} from "lucide-react";
import type { CaseStudy } from "@/lib/case-studies";
import { adjacentCaseStudies } from "@/lib/case-studies";

/* ── design primitives (mirrors the homepage banner system) ─────────────── */

type IconType = React.ComponentType<{ className?: string }>;
const accent = (hue: number, l = 0.78, c = 0.16) => `oklch(${l} ${c} ${hue})`;
const accentA = (hue: number, a: number, l = 0.6, c = 0.16) => `oklch(${l} ${c} ${hue} / ${a})`;
const BUILT_ICONS: IconType[] = [Brain, Database, Workflow, Zap, BarChart3, RefreshCw, Search, Target];

function useInView() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (el.getBoundingClientRect().top < window.innerHeight + 200) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold: 0, rootMargin: "0px 0px 200px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return { ref, inView };
}

function useCountUp(targetStr: string, inView: boolean, duration = 1500) {
  const [display, setDisplay] = useState(targetStr);
  useEffect(() => {
    if (!inView) return;
    const match = targetStr.match(/([\d,]+\.?\d*)/);
    // non-numeric values (e.g. "Curated") need no animation — display is already
    // initialised to targetStr, so we defer any correction out of the effect body.
    if (!match) {
      const id = requestAnimationFrame(() => setDisplay(targetStr));
      return () => cancelAnimationFrame(id);
    }
    const rawNum = match[1].replace(/,/g, "");
    const target = parseFloat(rawNum);
    const before = targetStr.slice(0, match.index);
    const after = targetStr.slice((match.index ?? 0) + match[1].length);
    let start: number | null = null;
    const step = (ts: number) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = target * eased;
      const fmt = target >= 1000 ? Math.round(cur).toLocaleString() : Math.round(cur).toString();
      setDisplay(before + fmt + after);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, targetStr, duration]);
  return display;
}

function IconChip({ icon: Icon, hue, size = 44 }: { icon: IconType; hue: number; size?: number }) {
  return (
    <span
      className="shrink-0 rounded-full flex items-center justify-center"
      style={{
        width: size, height: size,
        color: accent(hue, 0.85, 0.14),
        background: `radial-gradient(circle at 32% 28%, ${accentA(hue, 0.28, 0.5, 0.13)}, oklch(0.11 0.03 245))`,
        border: `1px solid ${accentA(hue, 0.45)}`,
        boxShadow: `0 0 16px ${accentA(hue, 0.28)}`,
      }}
    >
      <Icon className="w-1/2 h-1/2" />
    </span>
  );
}

/* fade-up wrapper */
function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(22px)",
        transition: `all 0.6s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ children, hue }: { children: React.ReactNode; hue: number }) {
  return (
    <div className="flex items-center gap-2.5 mb-5">
      <span className="h-4 w-1 shrink-0 rounded-full" style={{ background: accent(hue, 0.75, 0.18) }} />
      <span className="text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: accent(hue, 0.8, 0.15) }}>
        {children}
      </span>
    </div>
  );
}

function StatCard({ value, label, sub, hue, delay }: { value: string; label: string; sub?: string; hue: number; delay: number }) {
  const { ref, inView } = useInView();
  const animated = useCountUp(value, inView);
  return (
    <div
      ref={ref}
      className="flex flex-col p-6 rounded-2xl bg-card border border-border card-hover"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(18px)",
        transition: `all 0.55s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      <span className="text-3xl sm:text-4xl font-bold font-mono tabular-nums" style={{ color: accent(hue, 0.82, 0.15) }}>
        {animated}
      </span>
      <span className="mt-2 text-sm font-medium text-foreground/90">{label}</span>
      {sub && <span className="text-xs text-muted-foreground mt-0.5">{sub}</span>}
    </div>
  );
}

/* ── the page ───────────────────────────────────────────────────────────── */

export function CaseStudyView({ study }: { study: CaseStudy }) {
  const { hue } = study;
  const { prev, next } = adjacentCaseStudies(study.slug);

  return (
    <div className="relative min-h-screen bg-background">
      {/* ── top nav ── */}
      <nav className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-5xl mx-auto px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="font-mono font-semibold tracking-wider">Ghani Yusuf</span>
          </Link>
          <a
            href="https://www.linkedin.com/in/ghaniyusuf/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity"
          >
            LinkedIn ↗
          </a>
        </div>
      </nav>

      {/* ── hero ── */}
      <section className="relative pt-32 pb-16 overflow-hidden">
        <div className="absolute inset-0 grid-dots opacity-20" />
        <div
          className="absolute -top-24 left-1/2 -translate-x-1/2 w-[680px] h-[680px] rounded-full blur-[150px] pointer-events-none"
          style={{ background: accentA(hue, 0.1, 0.6, 0.16) }}
        />
        <div className="relative max-w-5xl mx-auto px-6">
          <Reveal>
            <div className="flex items-center gap-2.5 mb-5">
              <span className="h-4 w-1 shrink-0 rounded-full" style={{ background: accent(hue, 0.75, 0.18) }} />
              <span className="text-xs font-semibold uppercase tracking-[0.25em]" style={{ color: accent(hue, 0.8, 0.15) }}>
                {study.kicker}
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] mb-5">
              <span className="text-gradient">{study.name}</span>
            </h1>
            <p className="text-lg sm:text-xl text-foreground/85 leading-relaxed max-w-3xl">
              {study.tagline}
            </p>

            {/* meta row */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <span
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold"
                style={{ background: accentA(hue, 0.12, 0.5, 0.14), color: accent(hue, 0.82, 0.14), border: `1px solid ${accentA(hue, 0.4)}` }}
              >
                <span className="h-1.5 w-1.5 rounded-full animate-pulse" style={{ background: accent(hue, 0.78, 0.18) }} />
                {study.status}
              </span>
              <span className="text-sm text-muted-foreground">{study.role}</span>
              {study.liveUrl && (
                <a
                  href={study.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline ml-auto"
                >
                  Visit live <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>

            {/* stack pills */}
            <div className="mt-6 flex flex-wrap gap-1.5">
              {study.stack.map((t) => (
                <span key={t} className="text-[11px] px-2.5 py-1 rounded-full bg-secondary text-muted-foreground border border-border">
                  {t}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── problem + approach ── */}
      <section className="py-12">
        <div className="max-w-5xl mx-auto px-6 grid lg:grid-cols-2 gap-6">
          <Reveal className="p-7 rounded-2xl bg-card border border-border">
            <SectionLabel hue={45}>The problem</SectionLabel>
            <p className="text-muted-foreground leading-relaxed">{study.problem}</p>
          </Reveal>
          <Reveal delay={120} className="p-7 rounded-2xl bg-card border border-border">
            <SectionLabel hue={hue}>The approach</SectionLabel>
            <p className="text-muted-foreground leading-relaxed">{study.approach}</p>
          </Reveal>
        </div>
      </section>

      {/* ── architecture pipeline ── */}
      <section className="py-12 bg-secondary/10 border-y border-border">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <div className="text-center mb-12">
              <div className="text-xs font-mono font-semibold uppercase tracking-[0.3em] text-primary mb-3">End to end</div>
              <h2 className="text-2xl sm:text-3xl font-bold text-foreground">
                How it <span className="text-gradient">flows</span>
              </h2>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <div className="relative">
              <div className="hidden md:block absolute left-[6%] right-[6%] top-7 h-px flow-line" />
              <div className="relative flex flex-col md:flex-row md:items-start md:flex-wrap md:justify-center gap-y-6">
                {study.pipeline.map((node, i) => {
                  const last = i === study.pipeline.length - 1;
                  return (
                    <div key={node.label} className="flex flex-col md:flex-row md:items-start items-center">
                      <div className="flex flex-col items-center text-center gap-3 px-2 md:w-[140px]">
                        <div className="relative">
                          <span
                            className="flex items-center justify-center rounded-full font-mono font-bold"
                            style={{
                              width: 56, height: 56,
                              color: accent(hue, 0.86, 0.14),
                              border: `1.5px solid ${accentA(hue, 0.5)}`,
                              background: "oklch(0.07 0.02 260 / 0.7)",
                              boxShadow: `0 0 20px ${accentA(hue, 0.2)}`,
                            }}
                          >
                            {i + 1}
                          </span>
                        </div>
                        <div>
                          <div className="text-sm font-bold text-foreground">{node.label}</div>
                          <div className="text-xs text-muted-foreground mt-1 leading-snug max-w-[150px]">{node.sub}</div>
                        </div>
                      </div>
                      {!last && (
                        <ArrowRight className="w-5 h-5 shrink-0 my-2 md:my-0 md:mt-4 rotate-90 md:rotate-0" style={{ color: accentA(hue, 0.55, 0.7, 0.14) }} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── what I built ── */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <SectionLabel hue={hue}>What I built</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10">
              The pieces that <span className="text-gradient">shipped</span>
            </h2>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-4">
            {study.built.map((b, i) => {
              const Icon = BUILT_ICONS[i % BUILT_ICONS.length];
              return (
                <Reveal key={b.title} delay={i * 70}>
                  <div className="flex items-start gap-4 p-6 rounded-2xl bg-card border border-border card-hover h-full">
                    <IconChip icon={Icon} hue={hue} size={44} />
                    <div>
                      <h3 className="text-sm font-semibold text-foreground leading-tight">{b.title}</h3>
                      <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">{b.sub}</p>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── outcomes ── */}
      <section className="py-16 bg-secondary/10 border-y border-border">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal>
            <SectionLabel hue={165}>Outcomes</SectionLabel>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-10">
              The <span className="text-gradient">impact</span>
            </h2>
          </Reveal>
          <div className={`grid gap-4 ${study.outcomes.length === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}>
            {study.outcomes.map((o, i) => (
              <StatCard key={o.label} {...o} hue={hue} delay={i * 80} />
            ))}
          </div>
          {study.outcomeNote && (
            <Reveal delay={200}>
              <p className="mt-5 flex items-start gap-2 text-xs text-muted-foreground max-w-2xl">
                <ShieldCheck className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: accent(165, 0.78, 0.13) }} />
                {study.outcomeNote}
              </p>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── prev / next + CTA ── */}
      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 gap-4">
            <Link href={`/work/${prev.slug}`} className="group p-6 rounded-2xl bg-card border border-border card-hover">
              <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                <ArrowLeft className="w-3.5 h-3.5" /> Previous
              </div>
              <div className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{prev.name}</div>
              <div className="text-xs text-muted-foreground mt-1">{prev.kicker}</div>
            </Link>
            <Link href={`/work/${next.slug}`} className="group p-6 rounded-2xl bg-card border border-border card-hover sm:text-right">
              <div className="flex items-center gap-2 sm:justify-end text-xs text-muted-foreground mb-2">
                Next <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <div className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">{next.name}</div>
              <div className="text-xs text-muted-foreground mt-1">{next.kicker}</div>
            </Link>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/#work"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-opacity"
            >
              <ArrowLeft className="w-4 h-4" /> Back to all work
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
