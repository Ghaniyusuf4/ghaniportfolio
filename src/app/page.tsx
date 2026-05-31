"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { caseStudies } from "@/lib/case-studies";
import { AskWidget } from "@/components/ask-widget";
import { useEffect, useRef, useState } from "react";
import {
  Brain, Database, Workflow, Zap, BarChart3, RefreshCw,
  Search, Target, TrendingUp, Lightbulb, Compass, ArrowRight,
  Smartphone, Server, FileText, Check, Rocket, Wrench,
  Sparkles, Download, Quote, CalendarClock, Menu, X,
} from "lucide-react";

/* ─── config ────────────────────────────────────────────────────────────────
   Swap these two when ready:
   • RESUME_URL  → drop a PDF at /public/Ghani-Yusuf-Resume.pdf (or change the path)
   • BOOKING_URL → replace with a Calendly/Cal.com link, e.g. "https://cal.com/ghani/15min"
                   (defaults to a pre-filled email so the button works today)            */
const RESUME_URL = "/Ghani-Yusuf-Resume.pdf";
const BOOKING_URL =
  "mailto:yusufghani4@gmail.com?subject=15-min%20intro%20call&body=Hi%20Ghani%2C%20I%27d%20like%20to%20book%20a%2015-minute%20call.%20Here%27s%20what%20I%27d%20love%20to%20discuss%3A%0A%0A";

/* ─── data ──────────────────────────────────────────────────────────────── */

/* Real endorsements only. Add quotes here to switch the section on — while this
   array is empty, the "In their words" section renders nothing (no placeholders). */
const testimonials: { quote: string; name: string; role: string }[] = [
  // { quote: "Ghani shipped X in Y weeks and it's now used daily by …", name: "Full Name", role: "Title, Company" },
];

const aiTools = [
  {
    name: "Singular Import Portal",
    emoji: "📥",
    tagline: "Self-serve CSV import at enterprise scale",
    description:
      "CX teams — Solutions, Integration, and Consulting Engineers — upload messy 100–300 MB MMP attribution files. Portal validates 30+ business rules, cleans data, and delivers import-ready output, eliminating hours of manual work per client.",
    stats: [
      { label: "Files Processed", value: "89" },
      { label: "Rows Validated", value: "5.4M" },
      { label: "CX Time Saved", value: "~40 hrs" },
    ],
    stack: ["Next.js", "Cloudflare R2", "Neon PostgreSQL", "Inngest"],
    status: "Live",
    url: "https://singular-import-portal.vercel.app",
  },
  {
    name: "SAGE — Smart Assignment Engine",
    emoji: "🧠",
    tagline: "AI-powered Zendesk ticket routing",
    description:
      "Automatically routes Zendesk tickets across the entire CX org — Solutions, Support, Integration, and Consulting Engineers — based on account history, expertise, and workload. Eliminates manual triage at scale.",
    stats: [
      { label: "Tickets Processed", value: "1,240+" },
      { label: "Classification", value: "86%" },
      { label: "Feedback Loop", value: "12 fixes" },
    ],
    stack: ["Python", "Claude API", "Zendesk API", "Cloudflare Workers"],
    status: "Live",
    url: null,
  },
  {
    name: "PRIME — Daily CX Briefing",
    emoji: "📋",
    tagline: "Automated T2 intelligence digest",
    description:
      "Every morning, PRIME scans overnight Zendesk tickets, clusters by theme, and posts an AI-generated briefing to Slack — so every CX team member starts the day with full situational awareness before the first client call.",
    stats: [
      { label: "Agent Warm-up", value: "5 min" },
      { label: "Tickets Briefed", value: "100+" },
      { label: "T2 Time Saved", value: "4 hrs/wk" },
    ],
    stack: ["Claude API", "Slack API", "Zendesk API", "Cron"],
    status: "Live",
    url: null,
  },
  {
    name: "CX Copilot",
    emoji: "🤖",
    tagline: "AI assistant across the entire CX org",
    description:
      "Internal chat interface giving Solutions, Support, Integration, and Consulting Engineers instant access to integration docs, SDK references, and troubleshooting playbooks. Answers in seconds that used to take 30 min.",
    stats: [
      { label: "Queries Answered", value: "500+" },
      { label: "Research hrs Saved", value: "~85 hrs" },
      { label: "KB Tickets", value: "10,148" },
    ],
    stack: ["Next.js", "RAG Pipeline", "Claude API", "Vercel"],
    status: "Live",
    url: null,
  },
  {
    name: "Onboarding Console",
    emoji: "🚀",
    tagline: "Unified SaaS for the full CX org",
    description:
      "Full-stack portal centralising client onboarding across Solutions, Support, Integration, and Consulting teams — checklists, integration tracking, and progress dashboards in one place. Reduced onboarding time by 30%.",
    stats: [
      { label: "Projects Unified", value: "3" },
      { label: "Action Items", value: "45+" },
      { label: "CX Users", value: "~30" },
    ],
    stack: ["React", "FastAPI", "MongoDB", "AWS"],
    status: "Live",
    url: null,
  },
];

const experience = [
  {
    company: "Singular",
    role: "Manager – Customer Experience Org · Solutions, Support & Integration Engineering · Product Solutions Architect",
    period: "2015 – Present",
    duration: "10+ years",
    highlights: [
      "Led the global CX org — Solutions, Support, Integration, and Consulting Engineers — across APAC, EMEA, and Americas",
      "Turned ideas into production AI tools — built 5 live tools in 4 weeks that transformed daily workflows across the full CX org",
      "Influenced 30+ product features through deep customer feedback loops across all CX functions",
      "Architected 50+ enterprise MMP integrations (Meta, Google, AppsFlyer) across Solutions and Integration teams",
      "Reduced new-client onboarding time by 30% via Onboarding Console used by the entire CX org",
    ],
  },
  {
    company: "BankBazaar",
    role: "Product Engineer",
    period: "2013 – 2015",
    duration: "2 years",
    highlights: [
      "Built loan & insurance comparison product features at scale",
      "Worked across engineering and product in a high-growth fintech startup",
    ],
  },
  {
    company: "expEDIum",
    role: "Product Specialist",
    period: "2012 – 2013",
    duration: "1 year",
    highlights: ["Healthcare EDI integrations and product support"],
  },
];

const skills = [
  {
    category: "AI & LLM",
    items: ["Claude API", "LLM Orchestration", "RAG Pipelines", "Prompt Engineering", "AI Agent Design"],
  },
  {
    category: "Cloud & Infrastructure",
    items: ["Cloudflare Workers", "Vercel", "AWS", "Neon PostgreSQL", "Backblaze B2"],
  },
  {
    category: "Data & Analytics",
    items: ["BI Strategy", "Data Warehousing", "Attribution Modeling", "MMP Integrations", "ETL Pipelines"],
  },
  {
    category: "Platform & APIs",
    items: ["Zendesk API", "Slack API", "Meta / Google Ads APIs", "REST / GraphQL", "AppsFlyer"],
  },
  {
    category: "Languages & Frameworks",
    items: ["TypeScript", "Python", "Next.js", "React", "FastAPI"],
  },
  {
    category: "CX Org Leadership",
    items: ["Solutions Engineering", "Support Engineering", "Integration Engineering", "Consulting Engineering", "GTM Technical Strategy", "Presales → Post-sales", "Product Influence"],
  },
];

const impactNumbers = [
  { value: "5",      label: "AI tools shipped",          sub: "in 4 weeks" },
  { value: "5.4M",   label: "rows validated",             sub: "Import Portal" },
  { value: "~85 hrs",label: "SE research saved",          sub: "via CX Copilot" },
  { value: "86%",    label: "classification accuracy",    sub: "SAGE ticket routing" },
  { value: "1,240+", label: "tickets processed",          sub: "SAGE shadow mode" },
  { value: "10+",    label: "years at Singular",          sub: "building & scaling" },
  { value: "50+",    label: "enterprise integrations",    sub: "architected" },
  { value: "30+",    label: "product features",           sub: "influenced" },
];

/* ── CORTEX agent capabilities (mirrors the LinkedIn banner) ───────────── */
const cortexCapabilities = [
  { icon: Brain,     title: "Understands business context",   sub: "Reads the real problem, not just the prompt" },
  { icon: Database,  title: "Connects multiple data sources", sub: "Zendesk · wikis · help center · Salesforce" },
  { icon: Workflow,  title: "Reasons with LLMs & logic",      sub: "Multi-step, multi-agent, grounded" },
  { icon: Zap,       title: "Generates insights in real time", sub: "Drafts, routes & briefs in seconds" },
  { icon: BarChart3, title: "Recommends next best actions",   sub: "From answer to action, with citations" },
  { icon: RefreshCw, title: "Learns & improves continuously", sub: "Human feedback compounds into accuracy" },
];

/* ── The AI workflow I follow ──────────────────────────────────────────── */
const workflowSteps = [
  { icon: Search,   title: "Discover", sub: "Goals, data & the real problem" },
  { icon: Database, title: "Ingest",   sub: "Clean & connect the sources" },
  { icon: Brain,    title: "Analyze",  sub: "Models, RAG & reasoning" },
  { icon: Workflow, title: "Automate", sub: "Agents & workflows" },
  { icon: Target,   title: "Deliver",  sub: "Insights, actions & measurable impact" },
];

/* ── How I operate ─────────────────────────────────────────────────────── */
const pillars = [
  { icon: Target,     title: "Impact-focused",  sub: "Solve real problems that move the needle." },
  { icon: TrendingUp, title: "Data-driven",     sub: "Turn data into decisions and outcomes." },
  { icon: Lightbulb,  title: "Problem-solver",  sub: "Uncover the insight, then ship the fix." },
  { icon: Compass,    title: "Systems thinker", sub: "Always learning. Always improving." },
];

/* ── Expertise blocks (mirrors the LinkedIn banner) ────────────────────── */
const expertise = [
  { icon: Smartphone, hue: 192, title: "Mobile & SDK",         items: ["Hybrid app dev (Flutter + Native)", "SDK integration & troubleshooting", "Third-party SDK consulting", "Performance & stability", "CI/CD & release management"] },
  { icon: TrendingUp, hue: 250, title: "Growth & Attribution", items: ["Attribution strategy & implementation", "Incrementality & lift measurement", "SKAdNetwork & privacy-first tracking", "Funnel & cohort analytics", "Campaign optimization & ROI"] },
  { icon: Server,     hue: 300, title: "Server & Data",        items: ["Server log analysis & debugging", "Latency & performance investigation", "Cross-team & external collaboration", "Root-cause analysis & resolution", "Reliability & monitoring"] },
  { icon: FileText,   hue: 45,  title: "Docs & Enablement",    items: ["Technical documentation", "Architecture & process docs", "Decks & SE enablement", "Guides, playbooks & best practices", "Knowledge sharing & training"] },
];

const toolsTech = ["TypeScript", "Python", "Next.js", "Claude / LLMs", "RAG", "Vercel", "Neon", "SQL", "BigQuery", "Snowflake", "Looker Studio", "GitHub", "Airflow", "Docker", "Firebase", "Postman", "Zendesk", "Slack", "Salesforce"];

/* workflow accent hues (match the banner): violet · teal-green · teal · blue · magenta */
const WF_HUES = [300, 165, 190, 255, 340];

/* hero data-wave paths (flowing data stream) */
const WAVE_PATHS = [
  "M0,300 C150,240 300,360 450,300 S750,238 900,300 S1150,344 1200,300",
  "M0,262 C200,330 360,212 560,282 S880,360 1060,262 1200,300 1200,300",
  "M0,332 C180,270 390,382 600,322 S960,250 1200,332",
  "M0,292 C250,250 470,344 720,292 S1010,322 1200,280",
];

/* Hardcoded particle positions to avoid hydration mismatch */
const PARTICLES = [
  { x: 8,  y: 15, s: 2,   d: 25, dl: 0,  anim: "floatA" },
  { x: 22, y: 70, s: 1,   d: 18, dl: 4,  anim: "floatB" },
  { x: 40, y: 32, s: 1.5, d: 22, dl: 8,  anim: "floatC" },
  { x: 58, y: 82, s: 2,   d: 20, dl: 2,  anim: "floatA" },
  { x: 75, y: 48, s: 1,   d: 28, dl: 6,  anim: "floatB" },
  { x: 91, y: 22, s: 1.5, d: 16, dl: 10, anim: "floatC" },
  { x: 14, y: 55, s: 1,   d: 30, dl: 3,  anim: "floatA" },
  { x: 33, y: 88, s: 2,   d: 19, dl: 7,  anim: "floatB" },
  { x: 52, y: 12, s: 1.5, d: 24, dl: 1,  anim: "floatC" },
  { x: 68, y: 63, s: 1,   d: 21, dl: 9,  anim: "floatA" },
  { x: 87, y: 78, s: 2,   d: 17, dl: 5,  anim: "floatB" },
  { x: 6,  y: 40, s: 1.5, d: 26, dl: 11, anim: "floatC" },
  { x: 47, y: 57, s: 1,   d: 23, dl: 12, anim: "floatA" },
  { x: 80, y: 35, s: 2,   d: 15, dl: 2,  anim: "floatB" },
  { x: 19, y: 25, s: 1,   d: 29, dl: 8,  anim: "floatC" },
  { x: 63, y: 93, s: 1.5, d: 20, dl: 4,  anim: "floatA" },
  { x: 36, y: 67, s: 2,   d: 18, dl: 6,  anim: "floatB" },
  { x: 89, y: 52, s: 1,   d: 27, dl: 0,  anim: "floatC" },
  { x: 11, y: 80, s: 1.5, d: 22, dl: 14, anim: "floatA" },
  { x: 50, y: 43, s: 1,   d: 16, dl: 10, anim: "floatB" },
  { x: 27, y: 8,  s: 2,   d: 24, dl: 3,  anim: "floatC" },
  { x: 72, y: 18, s: 1,   d: 20, dl: 7,  anim: "floatA" },
  { x: 44, y: 98, s: 1.5, d: 19, dl: 5,  anim: "floatB" },
  { x: 96, y: 42, s: 1,   d: 23, dl: 13, anim: "floatC" },
  { x: 3,  y: 62, s: 2,   d: 17, dl: 9,  anim: "floatA" },
];

/* ─── hooks ──────────────────────────────────────────────────────────────── */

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

/* Typewriter: types out text character-by-character after startDelay ms */
function useTypewriter(text: string, speed = 42, startDelay = 900) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    const tid = setTimeout(() => {
      let i = 0;
      const iid = setInterval(() => {
        i++;
        setDisplayed(text.slice(0, i));
        if (i >= text.length) { clearInterval(iid); setDone(true); }
      }, speed);
      return () => clearInterval(iid);
    }, startDelay);
    return () => clearTimeout(tid);
  }, [text, speed, startDelay]);

  return { displayed, done };
}

/* CountUp: animates a numeric string like "5.4M", "86%", "1,240+", "~85 hrs" */
function useCountUp(targetStr: string, inView: boolean, duration = 1600) {
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    const match = targetStr.match(/([\d,]+\.?\d*)/);
    if (!match) {
      const id = requestAnimationFrame(() => setDisplay(targetStr));
      return () => cancelAnimationFrame(id);
    }

    const rawNum   = match[1].replace(/,/g, "");
    const target   = parseFloat(rawNum);
    const before   = targetStr.slice(0, match.index);
    const after    = targetStr.slice((match.index ?? 0) + match[1].length);
    const isDecimal = rawNum.includes(".");

    let startTime: number | null = null;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const p = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = target * eased;
      const fmt = isDecimal
        ? cur.toFixed(1)
        : target >= 1000
          ? Math.round(cur).toLocaleString()
          : Math.round(cur).toString();
      setDisplay(before + fmt + after);
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [inView, targetStr, duration]);

  return display;
}

/* Hardcoded star positions for the SAGE cinematic backdrop */
const STARS = [
  { x: 12, y: 8,  s: 1.5, d: 3.2,  dl: 0 },
  { x: 34, y: 15, s: 1,   d: 2.1,  dl: 1.1 },
  { x: 56, y: 5,  s: 2,   d: 4.0,  dl: 0.4 },
  { x: 78, y: 22, s: 1,   d: 2.8,  dl: 1.7 },
  { x: 91, y: 10, s: 1.5, d: 3.5,  dl: 0.8 },
  { x: 7,  y: 40, s: 1,   d: 2.4,  dl: 2.0 },
  { x: 23, y: 55, s: 2,   d: 3.8,  dl: 0.3 },
  { x: 45, y: 35, s: 1,   d: 2.6,  dl: 1.4 },
  { x: 67, y: 62, s: 1.5, d: 4.2,  dl: 0.6 },
  { x: 85, y: 48, s: 1,   d: 2.9,  dl: 1.9 },
  { x: 18, y: 72, s: 2,   d: 3.1,  dl: 0.9 },
  { x: 40, y: 80, s: 1,   d: 2.3,  dl: 1.5 },
  { x: 62, y: 88, s: 1.5, d: 4.5,  dl: 0.2 },
  { x: 82, y: 75, s: 1,   d: 3.0,  dl: 2.2 },
  { x: 95, y: 60, s: 2,   d: 2.7,  dl: 0.7 },
  { x: 3,  y: 25, s: 1,   d: 3.6,  dl: 1.3 },
  { x: 50, y: 18, s: 1.5, d: 2.2,  dl: 1.8 },
  { x: 72, y: 32, s: 1,   d: 3.9,  dl: 0.5 },
  { x: 88, y: 85, s: 2,   d: 2.5,  dl: 2.1 },
  { x: 29, y: 92, s: 1,   d: 4.1,  dl: 0.1 },
];

/* ── Horizontal crawl card data ─────────────────────────────────────────── */
const CRAWL_CARDS = [
  {
    tag: "THE PROBLEM",
    tagColor: "var(--orange)",
    headline: "86% routed right.\nThe other 14%?\nFlying blind.",
    body: "Every ticket SAGE mis-routes wastes SLA time, frustrates clients, and burns manager energy on manual fixes.",
    stat: null,
  },
  {
    tag: "THE INSIGHT",
    tagColor: "var(--primary)",
    headline: "Every override\nis a lesson.",
    body: "When a CX Ops Manager reassigns a ticket, they're not just fixing a mistake — they're teaching the AI what they know.",
    stat: null,
  },
  {
    tag: "THE MECHANISM",
    tagColor: "var(--orange)",
    headline: "Manager corrects.\nSAGE learns.\nAccuracy climbs.",
    body: "Each reassignment feeds a correction signal back into the routing model. The AI gets smarter with every shift.",
    stat: null,
  },
  {
    tag: "THE FEEDBACK LOOP",
    tagColor: "var(--primary)",
    headline: "One click.\nOne correction.\nOne step closer\nto perfect.",
    body: "A frictionless interface built for the pace of support ops. Managers don't write rules or fill forms — they act. Every tap, drag, or reassignment seeds the intelligence layer directly, in the flow of work.",
    stat: null,
  },
  {
    tag: "THE MANAGER INTERFACE",
    tagColor: "var(--orange)",
    headline: "Your queue.\nYour judgment.\nYour AI.",
    body: "See every routing decision SAGE made. Agree, override, or flag uncertainty. Each interaction is timestamped, weighted, and fed back into the model — within the same shift it was made.",
    stat: null,
  },
  {
    tag: "LIVE LEARNING · ON THE FLY",
    tagColor: "var(--primary)",
    headline: "The AI rewires\nbefore the next\nticket arrives.",
    body: "When 3+ manager corrections confirm a pattern, SAGE adapts its routing logic in real-time. No retraining cycle. No data team. No downtime. The model improves while the queue is still open.",
    stat: null,
  },
  {
    tag: "THE COMPOUND EFFECT",
    tagColor: "var(--orange)",
    headline: "Day 1: 86%.\nWeek 2: 91%.\nMonth 1: 95%+",
    body: "Accuracy compounds with every manager shift. Tribal knowledge — the routing instincts that live in your team's heads — crystallises into machine precision, automatically and continuously.",
    stat: null,
  },
  {
    tag: "THE IMPACT",
    tagColor: "var(--primary)",
    headline: "From 86%\ntoward 95%+\naccuracy.",
    body: "Two weeks of manager feedback. Measurable improvement. The AI trained on your org's own tribal knowledge.",
    stat: "95%+",
  },
  {
    tag: "THE SHIFT",
    tagColor: "var(--orange)",
    headline: "CX Ops Managers\ndon't just use SAGE.\nThey teach it.",
    body: "Every manager becomes a co-author of the AI. Human expertise and machine scale — finally working as one.",
    stat: null,
  },
  {
    tag: "SAGE 2.0 · ALPHA",
    tagColor: "var(--primary)",
    headline: "This is how\nAI and humans build\nsomething better.",
    body: "The Human Feedback Loop MVP is in development. This is the next frontier for CX intelligence at Singular.",
    stat: null,
  },
];

function SAGEMVPCrawl() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  /* duplicate cards for seamless infinite loop */
  const cards = [...CRAWL_CARDS, ...CRAWL_CARDS];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden"
      style={{ height: "100svh", minHeight: "640px", background: "oklch(0.04 0.02 235)" }}
    >
      {/* star field */}
      {mounted && STARS.map((s, i) => (
        <span key={i} className="absolute rounded-full bg-white pointer-events-none"
          style={{
            left: `${s.x}%`, top: `${s.y}%`,
            width: `${s.s}px`, height: `${s.s}px`,
            animation: `twinkle ${s.d}s ease-in-out infinite ${s.dl}s`,
          }}
        />
      ))}

      {/* scanlines */}
      <div className="scanlines" />

      {/* left / right edge fades */}
      <div className="crawl-fade-left" />
      <div className="crawl-fade-right" />

      {/* top gradient so header sits cleanly */}
      <div className="absolute top-0 left-0 right-0 h-40 pointer-events-none z-[1]"
        style={{ background: "linear-gradient(to bottom, oklch(0.04 0.02 235) 40%, transparent)" }}
      />

      {/* bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none z-[1]"
        style={{ background: "linear-gradient(to top, oklch(0.04 0.02 235) 40%, transparent)" }}
      />

      {/* ── header ── */}
      <div className="absolute top-0 left-0 right-0 z-10 px-4 sm:px-6 pt-4 sm:pt-6">
        {/* glitching title — centred */}
        <div className="flex flex-col items-center mb-2">
          <div className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-[0.35em] text-gradient glitch-text">
            SAGE
          </div>
          <div className="mt-1 text-[9px] sm:text-[10px] font-mono tracking-widest uppercase" style={{ color: "oklch(0.50 0.01 235)" }}>
            Smart Assignment &amp; Growth Engine
          </div>
          <div className="mt-2 h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
        </div>
        {/* episode + badge row */}
        <div className="flex items-center justify-between">
          <div className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase" style={{ color: "oklch(0.45 0.01 235)" }}>
            SAGE · Episode II
          </div>
          {/* alpha badge */}
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded border" style={{
            borderColor: "oklch(0.72 0.18 45 / 0.4)",
            background: "oklch(0.72 0.18 45 / 0.08)",
          }}>
            <span className="h-1.5 w-1.5 rounded-full animate-pulse shrink-0" style={{ background: "var(--orange)" }} />
            <span className="text-[9px] sm:text-[10px] font-mono font-semibold tracking-widest uppercase" style={{ color: "var(--orange)" }}>
              Alpha · In Dev
            </span>
          </div>
        </div>
      </div>

      {/* ── horizontal crawl track ── */}
      <div
        className="absolute inset-0 flex items-center"
        style={{ top: "clamp(110px, 18vh, 140px)", bottom: "60px" }}
      >
        <div
          className="crawl-h-track"
          style={{
            "--crawl-dur": "60s",
            "--crawl-play": playing ? "running" : "paused",
          } as React.CSSProperties}
        >
          {cards.map((card, i) => (
            <div key={i} className="inline-flex items-stretch" style={{ flexShrink: 0 }}>
              <div className="crawl-card">
                {/* category tag */}
                <div className="mb-4 text-[11px] font-mono font-semibold tracking-widest uppercase" style={{ color: card.tagColor }}>
                  — {card.tag} —
                </div>

                {/* big headline */}
                <h2
                  className="font-black leading-tight mb-5"
                  style={{
                    fontSize: "clamp(1.6rem, 3.5vw, 2.8rem)",
                    color: "oklch(0.97 0 0)",
                    whiteSpace: "pre-line",
                    lineHeight: 1.15,
                  }}
                >
                  {card.headline}
                </h2>

                {/* large stat if present */}
                {card.stat && (
                  <div
                    className="font-black text-gradient mb-4"
                    style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)", lineHeight: 1 }}
                  >
                    {card.stat}
                  </div>
                )}

                {/* body text */}
                <p
                  className="leading-relaxed max-w-xs"
                  style={{
                    fontSize: "clamp(0.85rem, 1.5vw, 1rem)",
                    color: "oklch(0.62 0.01 235)",
                  }}
                >
                  {card.body}
                </p>
              </div>

              {/* vertical divider between cards */}
              <div className="crawl-divider self-center" />
            </div>
          ))}
        </div>
      </div>

      {/* ── play/pause ── */}
      <button
        onClick={() => setPlaying(p => !p)}
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-10 flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-mono transition-all hover:opacity-90"
        style={{
          borderColor: "oklch(0.70 0.16 192 / 0.35)",
          color: "oklch(0.70 0.16 192)",
          background: "oklch(0.10 0.028 235 / 0.85)",
        }}
      >
        {playing ? "⏸ Pause" : "▶ Play"}
      </button>
    </section>
  );
}

/* ─── small components ───────────────────────────────────────────────────── */

function SectionLabel({ children }: { children: React.ReactNode }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className="flex items-center gap-2 mb-10"
      style={{
        animation: inView ? "slideLeft 0.5s ease forwards" : "none",
        opacity: inView ? undefined : 0,
      }}
    >
      <span className="font-bold text-sm select-none" style={{ color: "var(--orange)" }}>—</span>
      <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--orange)" }}>
        {children}
      </span>
    </div>
  );
}

function StatCard({ value, label, sub, delay = 0 }: { value: string; label: string; sub: string; delay?: number }) {
  const { ref, inView } = useInView();
  const animated = useCountUp(value, inView);

  return (
    <div
      ref={ref}
      className="flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border card-hover"
      style={{
        transform: inView ? "translateY(0) scale(1)" : "translateY(20px) scale(0.97)",
        transition: `transform 0.55s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      <span className="text-4xl font-bold text-gradient font-mono tabular-nums">{animated}</span>
      <span className="mt-1 text-sm font-medium text-foreground/90">{label}</span>
      <span className="text-xs text-muted-foreground">{sub}</span>
    </div>
  );
}

function ToolCard({ tool, delay = 0 }: { tool: (typeof aiTools)[0]; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className="group flex flex-col gap-4 p-6 rounded-2xl bg-card border border-border card-hover"
      style={{
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `transform 0.55s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl group-hover:scale-110 transition-transform duration-200">{tool.emoji}</span>
          <div>
            <h3 className="font-semibold text-foreground leading-tight">{tool.name}</h3>
            <p className="text-xs text-primary mt-0.5">{tool.tagline}</p>
          </div>
        </div>
        <Badge variant="outline" className="shrink-0 text-xs border-primary/40 text-primary bg-primary/10">
          {tool.status}
        </Badge>
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed">{tool.description}</p>

      <div className="grid grid-cols-3 gap-2">
        {tool.stats.map((s) => (
          <div key={s.label} className="rounded-lg bg-secondary/50 p-2.5 text-center group-hover:bg-primary/10 transition-colors duration-300">
            <div className="text-lg font-bold font-mono text-gradient">{s.value}</div>
            <div className="text-[10px] text-muted-foreground leading-tight mt-0.5">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-1.5 mt-auto">
        {tool.stack.map((t) => (
          <span key={t} className="text-[11px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
            {t}
          </span>
        ))}
        {tool.url && (
          <a
            href={tool.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 transition-colors ml-auto"
          >
            Live ↗
          </a>
        )}
      </div>
    </div>
  );
}

function ExperienceCard({ exp, delay = 0 }: { exp: (typeof experience)[0]; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className="grid lg:grid-cols-[280px_1fr] gap-6 p-6 rounded-2xl bg-card border border-border card-hover"
      style={{
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `transform 0.55s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      <div>
        <h3 className="text-lg font-semibold text-foreground">{exp.company}</h3>
        <p className="text-sm text-primary mt-0.5">{exp.role}</p>
        <div className="flex items-center gap-2 mt-3">
          <span className="text-xs font-mono text-muted-foreground">{exp.period}</span>
          <Badge variant="outline" className="text-xs">{exp.duration}</Badge>
        </div>
      </div>
      <ul className="space-y-2">
        {exp.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2 text-sm text-muted-foreground">
            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            {h}
          </li>
        ))}
      </ul>
    </div>
  );
}

function SkillGroup({ group, delay = 0 }: { group: (typeof skills)[0]; delay?: number }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className="p-5 rounded-2xl bg-card border border-border card-hover"
      style={{
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `transform 0.55s cubic-bezier(0.22,1,0.36,1) ${delay}ms`,
      }}
    >
      <h4 className="text-sm font-semibold text-foreground mb-3">{group.category}</h4>
      <div className="flex flex-wrap gap-2">
        {group.items.map((item) => (
          <span
            key={item}
            className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground border border-border hover:border-primary/50 hover:text-foreground hover:bg-primary/10 transition-all duration-200 cursor-default"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ─── banner-aligned sections ───────────────────────────────────────────── */

type IconType = React.ComponentType<{ className?: string }>;

/* banner accent hues: cyan · blue · violet · orange · teal-green · sky */
const ACCENTS = [192, 250, 300, 45, 165, 222];
const accent = (hue: number, l = 0.78, c = 0.16) => `oklch(${l} ${c} ${hue})`;
const accentA = (hue: number, a: number, l = 0.6, c = 0.16) => `oklch(${l} ${c} ${hue} / ${a})`;

/* gradient-tinted, glowing circular icon chip — the banner's signature element */
function IconChip({ icon: Icon, hue, size = 44 }: { icon: IconType; hue: number; size?: number }) {
  return (
    <span
      className="shrink-0 rounded-full flex items-center justify-center transition-transform duration-200"
      style={{
        width: size,
        height: size,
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

/* flowing data-stream wave — the banner's signature hero graphic */
function DataWave() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] overflow-hidden" aria-hidden>
      <svg className="w-full h-full" viewBox="0 0 1200 400" preserveAspectRatio="none">
        <defs>
          <linearGradient id="waveGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="oklch(0.80 0.15 200)" />
            <stop offset="42%" stopColor="oklch(0.66 0.18 270)" />
            <stop offset="74%" stopColor="oklch(0.62 0.20 320)" />
            <stop offset="100%" stopColor="oklch(0.76 0.18 50)" />
          </linearGradient>
          <filter id="waveGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
        </defs>
        {WAVE_PATHS.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke="url(#waveGrad)"
            strokeWidth={1.6}
            strokeLinecap="round"
            className="wave-flow"
            style={{
              opacity: 0.16 + i * 0.16,
              strokeDasharray: "2.5 11",
              animationDuration: `${7 + i * 1.8}s`,
              animationDelay: `${i * -1.6}s`,
              filter: "url(#waveGlow)",
            }}
          />
        ))}
      </svg>
    </div>
  );
}

function Capability({ icon, title, sub, hue }: { icon: IconType; title: string; sub: string; hue: number }) {
  return (
    <div className="flex items-start gap-3 p-3 rounded-xl border border-transparent hover:border-border hover:bg-card/60 transition-all duration-200">
      <IconChip icon={icon} hue={hue} size={42} />
      <div>
        <div className="text-sm font-semibold text-foreground leading-tight">{title}</div>
        <div className="text-xs text-muted-foreground mt-0.5 leading-snug">{sub}</div>
      </div>
    </div>
  );
}

function CortexAgent() {
  const { ref, inView } = useInView();
  const pill = "px-5 py-2 rounded-full text-sm font-bold shadow-sm";
  return (
    <section id="cortex" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 grid-dots opacity-25" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[620px] rounded-full bg-primary/8 blur-[150px] pointer-events-none" />
      <div
        ref={ref}
        className="relative max-w-6xl mx-auto px-6"
        style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
      >
        <div className="text-center mb-14">
          <div className="text-xs font-mono font-semibold uppercase tracking-[0.3em] text-primary mb-3">Cortex · Agentic AI</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
            The AI agent I built to <span className="text-gradient">think, reason &amp; act</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            One AI operating layer — used daily across Support, Sales, Marketing &amp; Product. Not a prototype: grounded, governed, and in production.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_minmax(200px,auto)_1fr] gap-6 lg:gap-8 items-center">
          <div className="space-y-3 order-2 lg:order-1">
            {cortexCapabilities.slice(0, 3).map((c, i) => <Capability key={c.title} {...c} hue={ACCENTS[i]} />)}
          </div>

          <div className="order-1 lg:order-2 flex justify-center py-4">
            <div className="relative w-56 h-56 flex items-center justify-center">
              {/* soft outer bloom */}
              <div className="absolute inset-0 rounded-full blur-2xl animate-pulse-glow"
                   style={{ background: "radial-gradient(circle, oklch(0.66 0.18 255 / 0.40), transparent 70%)" }} />
              {/* rotating conic halo, masked into a ring */}
              <div className="absolute inset-0 rounded-full orb-conic" />
              <div className="absolute inset-[3px] rounded-full" style={{ background: "oklch(0.06 0.028 235)" }} />
              {/* faint counter-rotating guide ring */}
              <div className="absolute inset-7 rounded-full border border-primary/15"
                   style={{ animation: "spinSlow 26s linear infinite reverse" }} />
              {/* core */}
              <div className="relative flex flex-col items-center justify-center w-36 h-36 rounded-full backdrop-blur-sm"
                   style={{
                     background: "radial-gradient(circle at 50% 32%, oklch(0.17 0.04 250), oklch(0.08 0.03 240))",
                     border: "1px solid oklch(0.66 0.16 250 / 0.5)",
                     boxShadow: "inset 0 0 28px oklch(0.5 0.2 265 / 0.35), 0 0 36px oklch(0.6 0.18 255 / 0.28)",
                   }}>
                <Brain className="w-9 h-9 mb-1" style={{ color: "oklch(0.84 0.13 205)" }} />
                <span className="text-lg font-black text-gradient tracking-wide">CORTEX</span>
                <span className="text-[9px] font-mono uppercase tracking-[0.3em] text-muted-foreground mt-0.5">AI Agent</span>
              </div>
              {/* glowing ring platform beneath the brain */}
              <div className="absolute left-1/2 -translate-x-1/2 bottom-[-22px] w-44 h-12 pointer-events-none">
                <div className="absolute inset-0 rounded-[50%] border" style={{ borderColor: "oklch(0.66 0.17 250 / 0.5)", boxShadow: "0 0 28px oklch(0.6 0.18 262 / 0.40)" }} />
                <div className="absolute inset-x-6 inset-y-2 rounded-[50%] border" style={{ borderColor: "oklch(0.62 0.19 300 / 0.45)" }} />
                <div className="absolute inset-x-12 inset-y-[14px] rounded-[50%]" style={{ background: "radial-gradient(ellipse, oklch(0.66 0.20 285 / 0.5), transparent 70%)" }} />
              </div>
            </div>
          </div>

          <div className="space-y-3 order-3">
            {cortexCapabilities.slice(3).map((c, i) => <Capability key={c.title} {...c} hue={ACCENTS[i + 3]} />)}
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-center gap-3">
          <span className={pill} style={{ background: "oklch(0.60 0.13 165)", color: "oklch(0.99 0 0)" }}>Data</span>
          <span className="text-muted-foreground font-bold text-lg">+</span>
          <span className={pill} style={{ background: "oklch(0.55 0.17 257)", color: "oklch(0.99 0 0)" }}>AI</span>
          <span className="text-muted-foreground font-bold text-lg">+</span>
          <span className={pill} style={{ background: "oklch(0.52 0.19 300)", color: "oklch(0.99 0 0)" }}>Automation</span>
          <span className="text-muted-foreground font-bold text-lg">=</span>
          <span className={pill} style={{ background: "oklch(0.66 0.17 50)", color: "oklch(0.99 0 0)" }}>Impact</span>
        </div>
      </div>
    </section>
  );
}

function WorkflowStrip() {
  const { ref, inView } = useInView();
  return (
    <section id="workflow" className="py-20 bg-secondary/10 border-y border-border">
      <div
        ref={ref}
        className="max-w-6xl mx-auto px-6"
        style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(24px)", transition: "all 0.7s cubic-bezier(0.22,1,0.36,1)" }}
      >
        <div className="text-center mb-12">
          <div className="text-xs font-mono font-semibold uppercase tracking-[0.3em] text-primary mb-3">The AI workflow I follow</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            From discovery to <span className="text-gradient">measurable impact</span>
          </h2>
        </div>
        <div className="relative">
          {/* flowing data line behind the steps (desktop) */}
          <div className="hidden md:block absolute left-[10%] right-[10%] top-7 h-px flow-line" />
          <div className="relative flex flex-col md:flex-row md:items-start">
            {workflowSteps.map((s, i) => {
              const last = i === workflowSteps.length - 1;
              const Icon = s.icon;
              const hue = WF_HUES[i];
              return (
                <div key={s.title} className="flex flex-col md:flex-row md:flex-1 items-center md:items-start">
                  <div className="flex flex-col items-center text-center gap-3 md:flex-1 px-2">
                    <div className="relative">
                      <span
                        className="flex items-center justify-center rounded-full"
                        style={{
                          width: 64,
                          height: 64,
                          color: accent(hue, 0.85, 0.15),
                          border: `1.5px solid ${accentA(hue, 0.55)}`,
                          background: "oklch(0.07 0.02 260 / 0.7)",
                          boxShadow: `0 0 22px ${accentA(hue, 0.22)}`,
                        }}
                      >
                        <Icon className="w-7 h-7" />
                      </span>
                      <span
                        className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full text-[10px] font-mono font-bold flex items-center justify-center"
                        style={{ background: accent(hue, 0.8, 0.15), color: "oklch(0.07 0.02 260)" }}
                      >
                        {i + 1}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-foreground font-mono tracking-wide uppercase">{s.title}</div>
                      <div className="text-xs text-muted-foreground mt-1 max-w-[150px]">{s.sub}</div>
                    </div>
                  </div>
                  {!last && (
                    <ArrowRight className="w-5 h-5 text-primary/50 shrink-0 my-3 md:my-0 md:mt-5 rotate-90 md:rotate-0" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function Pillars() {
  const { ref, inView } = useInView();
  return (
    <section className="py-20">
      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="text-xs font-mono font-semibold uppercase tracking-[0.3em] text-primary mb-3">How I operate</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Principles behind the <span className="text-gradient">build</span></h2>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {pillars.map((p, i) => (
            <div
              key={p.title}
              className="flex flex-col items-center text-center gap-3 p-6 rounded-2xl bg-card border border-border card-hover"
              style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(20px)", transition: `all 0.55s cubic-bezier(0.22,1,0.36,1) ${i * 80}ms` }}
            >
              <IconChip icon={p.icon} hue={ACCENTS[i]} size={52} />
              <div className="text-sm font-semibold text-foreground">{p.title}</div>
              <div className="text-xs text-muted-foreground leading-snug">{p.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Impact band — truthful positioning statement (no third-party quotes) ── */
function ImpactBand() {
  const { ref, inView } = useInView();
  return (
    <section className="py-20 bg-secondary/10 border-y border-border">
      <div
        ref={ref}
        className="max-w-4xl mx-auto px-6 text-center"
        style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(20px)", transition: "all 0.6s cubic-bezier(0.22,1,0.36,1)" }}
      >
        <div className="text-xs font-mono font-semibold uppercase tracking-[0.3em] text-primary mb-6">Work that scales</div>
        <Quote className="w-8 h-8 mx-auto mb-5" style={{ color: accent(192, 0.6, 0.14) }} />
        <p className="text-2xl sm:text-3xl font-medium leading-snug text-foreground">
          I lead technical strategy for Singular&apos;s{" "}
          <span className="text-gradient">top-15 global enterprise customers</span>{" "}
          — architecting the attribution, SDK and data-pipeline integrations that brands
          across gaming, commerce &amp; mobility rely on to measure growth.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {["Gaming", "Commerce", "Mobility", "APAC · EMEA · Americas"].map((t) => (
            <span key={t} className="text-xs px-3 py-1 rounded-full bg-secondary text-muted-foreground border border-border">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Social proof — renders only when real testimonials exist ──────────── */
function Testimonials() {
  const { ref, inView } = useInView();
  if (testimonials.length === 0) return null;
  const cols = testimonials.length === 1 ? "max-w-2xl mx-auto" : "md:grid-cols-2 lg:grid-cols-3";
  return (
    <section className="py-20 bg-secondary/10 border-y border-border">
      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="text-xs font-mono font-semibold uppercase tracking-[0.3em] text-primary mb-3">In their words</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            What people who&apos;ve <span className="text-gradient">worked with me</span> say
          </h2>
        </div>
        <div className={`grid gap-5 ${cols}`}>
          {testimonials.map((t, i) => (
            <figure
              key={t.name}
              className="flex flex-col gap-4 p-6 rounded-2xl bg-card border border-border card-hover"
              style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(20px)", transition: `all 0.55s cubic-bezier(0.22,1,0.36,1) ${i * 80}ms` }}
            >
              <Quote className="w-6 h-6 shrink-0" style={{ color: accent(192, 0.7, 0.14) }} />
              <blockquote className="text-sm text-foreground/90 leading-relaxed flex-1">{t.quote}</blockquote>
              <figcaption className="flex items-center gap-3 pt-3 border-t border-border">
                <span className="w-9 h-9 rounded-full bg-primary/15 text-primary flex items-center justify-center text-sm font-semibold shrink-0">{t.name.charAt(0)}</span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-foreground leading-tight">{t.name}</span>
                  <span className="block text-xs text-muted-foreground leading-tight">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExpertiseGrid() {
  const { ref, inView } = useInView();
  return (
    <section id="expertise" className="py-20 bg-secondary/10 border-y border-border">
      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="text-xs font-mono font-semibold uppercase tracking-[0.3em] text-primary mb-3">What I bring</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">
            Depth across the <span className="text-gradient">full stack of the problem</span>
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {expertise.map((e, i) => (
            <div
              key={e.title}
              className="flex flex-col gap-4 p-6 rounded-2xl bg-card border border-border card-hover"
              style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(20px)", transition: `all 0.55s cubic-bezier(0.22,1,0.36,1) ${i * 80}ms` }}
            >
              <div className="flex items-center gap-3">
                <IconChip icon={e.icon} hue={e.hue} size={44} />
                <h3 className="text-sm font-bold text-foreground leading-tight">{e.title}</h3>
              </div>
              <ul className="space-y-2">
                {e.items.map((it) => (
                  <li key={it} className="flex items-start gap-2 text-xs text-muted-foreground leading-snug">
                    <Check className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: accent(e.hue, 0.8, 0.14) }} />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-4 p-6 rounded-2xl bg-card border border-border">
          <div className="flex items-center gap-3 mb-4">
            <IconChip icon={Wrench} hue={222} size={40} />
            <h3 className="text-sm font-bold text-foreground">Tools &amp; technologies I use</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {toolsTech.map((t) => (
              <span key={t} className="text-xs px-2.5 py-1 rounded-full bg-secondary text-muted-foreground border border-border hover:border-primary/40 hover:text-foreground transition-colors">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Featured work — links into the deep-dive case studies ─────────────── */
function FeaturedWork() {
  const { ref, inView } = useInView();
  const leadIcons = [Brain, Database, Workflow];
  return (
    <section id="work" className="py-20">
      <div ref={ref} className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <div className="text-xs font-mono font-semibold uppercase tracking-[0.3em] text-primary mb-3">Featured work</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-3">
            Systems I <span className="text-gradient">designed &amp; shipped</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Three deep dives into production AI systems — the problem, the architecture, and exactly what shipped.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-5">
          {caseStudies.map((c, i) => (
            <Link
              key={c.slug}
              href={`/work/${c.slug}`}
              className="group flex flex-col gap-4 p-6 rounded-2xl bg-card border border-border card-hover"
              style={{ opacity: inView ? 1 : 0, transform: inView ? "translateY(0)" : "translateY(22px)", transition: `all 0.55s cubic-bezier(0.22,1,0.36,1) ${i * 90}ms` }}
            >
              <div className="flex items-center justify-between gap-3">
                <IconChip icon={leadIcons[i] ?? Brain} hue={c.hue} size={46} />
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-semibold whitespace-nowrap"
                  style={{ background: accentA(c.hue, 0.12, 0.5, 0.14), color: accent(c.hue, 0.82, 0.14), border: `1px solid ${accentA(c.hue, 0.4)}` }}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent(c.hue, 0.78, 0.18) }} />
                  {c.status.split(" · ")[0]}
                </span>
              </div>
              <div>
                <div className="text-[11px] font-mono uppercase tracking-widest text-muted-foreground mb-1">{c.kicker}</div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">{c.name}</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed line-clamp-4">{c.tagline}</p>
              <div className="flex flex-wrap gap-1.5">
                {c.stack.slice(0, 3).map((t) => (
                  <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">{t}</span>
                ))}
              </div>
              <span className="mt-auto inline-flex items-center gap-1 text-sm font-medium text-primary">
                Read case study <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─── page ────────────────────────────────────────────────────────────────── */

export default function Portfolio() {
  const [scrolled, setScrolled]   = useState(false);
  const [mounted, setMounted]     = useState(false);
  const [menuOpen, setMenuOpen]   = useState(false);
  const [mouse, setMouse]         = useState({ x: -400, y: -400 });

  /* typewriter for hero italic subline */
  const { displayed: typeText, done: typeDone } = useTypewriter("Most people in AI advise. I build.", 40, 900);

  useEffect(() => {
    const mountId = requestAnimationFrame(() => setMounted(true));

    const onScroll = () => setScrolled(window.scrollY > 40);
    const onMouse  = (e: MouseEvent) => setMouse({ x: e.clientX, y: e.clientY });

    window.addEventListener("scroll", onScroll);
    window.addEventListener("mousemove", onMouse);
    return () => {
      cancelAnimationFrame(mountId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouse);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-background">

      {/* ── cursor glow ──────────────────────────────────────────────────── */}
      {mounted && (
        <div
          className="pointer-events-none fixed inset-0 z-30 transition-all duration-100"
          style={{
            background: `radial-gradient(280px at ${mouse.x}px ${mouse.y}px, oklch(0.70 0.16 192 / 0.07), transparent 80%)`,
          }}
        />
      )}

      {/* ── nav ──────────────────────────────────────────────────────────── */}
      <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled || menuOpen ? "bg-background/80 backdrop-blur-md border-b border-border" : ""}`}>
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <span className="font-mono text-sm text-primary font-semibold tracking-wider">GY</span>
          <div className="hidden sm:flex items-center gap-6 text-sm text-muted-foreground">
            {["Cortex", "Work", "Tools", "Expertise", "Skills"].map((s) => (
              <a key={s} href={`#${s.toLowerCase()}`} className="hover:text-foreground transition-colors">{s}</a>
            ))}
            <a
              href="https://www.linkedin.com/in/ghaniyusuf/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1 rounded-full bg-primary text-primary-foreground text-xs font-medium hover:opacity-90 transition-opacity animate-pulse-glow"
            >
              LinkedIn ↗
            </a>
          </div>
          {/* mobile hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="sm:hidden -mr-2 p-2 rounded-lg text-muted-foreground hover:text-foreground transition-colors"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {/* mobile dropdown */}
        {menuOpen && (
          <div className="sm:hidden border-t border-border bg-background/95 backdrop-blur-md">
            <div className="max-w-6xl mx-auto px-6 py-3 flex flex-col">
              {["Cortex", "Work", "Tools", "Expertise", "Skills"].map((s) => (
                <a
                  key={s}
                  href={`#${s.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="py-2.5 text-sm text-muted-foreground hover:text-foreground border-b border-border/50 last:border-0 transition-colors"
                >
                  {s}
                </a>
              ))}
              <a
                href="https://www.linkedin.com/in/ghaniyusuf/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMenuOpen(false)}
                className="mt-3 inline-flex w-fit items-center gap-1 px-3.5 py-1.5 rounded-full bg-primary text-primary-foreground text-xs font-medium"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        )}
      </nav>

      {/* ── hero ─────────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-14 overflow-hidden hero-ambient">

        {/* animated dot grid */}
        <div className="absolute inset-0 grid-dots-animated" />

        {/* central soft glow */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-primary/6 blur-[160px] pointer-events-none" />

        {/* GY watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
          <span
            className="font-black leading-none tracking-tighter text-foreground"
            style={{ fontSize: "38vw", opacity: 0.025 }}
          >
            GY
          </span>
        </div>

        {/* floating particles */}
        {mounted && PARTICLES.map((p, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-primary pointer-events-none"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.s}px`,
              height: `${p.s}px`,
              opacity: 0.55,
              animation: `${p.anim} ${p.d}s ease-in-out infinite ${p.dl}s`,
            }}
          />
        ))}

        {/* flowing data-wave */}
        <DataWave />

        <div className="relative max-w-6xl mx-auto px-6 py-20 sm:py-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* ── text column ── */}
          <div>
            {/* section label */}
            <div
              className="hero-item flex items-center gap-2.5 mb-6"
              style={{ animationDelay: "80ms" }}
            >
              <span className="accent-bar h-4 w-1 shrink-0" />
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--orange)" }}>
                AI Solutions Architect &amp; Builder
              </span>
            </div>

            {/* name */}
            <h1
              className="hero-item text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] mb-3"
              style={{ animationDelay: "220ms" }}
            >
              <span className="text-foreground">Ghani</span>{" "}
              <span className="text-gradient">Yusuf</span>
            </h1>

            {/* typewriter italic subline */}
            <p
              className="hero-item text-lg sm:text-xl lg:text-2xl font-medium italic mb-4 min-h-[2rem]"
              style={{ animationDelay: "400ms", color: "var(--primary)" }}
            >
              {typeText}
              {!typeDone && <span className="cursor-blink" style={{ color: "var(--primary)" }} />}
            </p>

            {/* bio */}
            <p
              className="hero-item text-muted-foreground text-base mb-6 leading-relaxed max-w-md"
              style={{ animationDelay: "600ms" }}
            >
              Solutions leader who never stopped being an engineer. In ~4 weeks I shipped 5
              production AI systems — Cortex — now used daily across Support, Sales, Marketing
              &amp; Product at Singular. 10+ years across APAC, EMEA &amp; Americas.
            </p>

            {/* badges */}
            <div
              className="hero-item flex flex-wrap gap-2 mb-8"
              style={{ animationDelay: "750ms" }}
            >
              {["AI Solutions Architect", "LLM Orchestration", "Multi-Agent RAG", "Workflow Automation", "Enterprise Integration"].map((t) => (
                <Badge key={t} variant="secondary" className="text-xs font-normal">{t}</Badge>
              ))}
            </div>

            {/* CTAs */}
            <div
              className="hero-item flex flex-wrap items-center gap-4"
              style={{ animationDelay: "900ms" }}
            >
              <a
                href="https://www.linkedin.com/in/ghaniyusuf/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition-all animate-pulse-glow"
              >
                Connect on LinkedIn ↗
              </a>
              <a
                href="mailto:yusufghani4@gmail.com"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
              >
                Get in touch
              </a>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
              >
                <Download className="w-3.5 h-3.5" /> Résumé
              </a>
            </div>

            {/* Ask-my-AI pill — opens the grounded assistant */}
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-ask-widget"))}
              className="hero-item group mt-5 inline-flex items-center gap-2.5 rounded-full pl-2 pr-4 py-1.5 text-sm bg-secondary/40 border border-primary/30 text-foreground/90 hover:border-primary/60 hover:bg-secondary/60 transition-all"
              style={{ animationDelay: "1050ms" }}
              aria-label="Ask my AI assistant anything about my work"
            >
              <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-primary/15 text-primary animate-pulse-glow shrink-0">
                <Sparkles className="w-3.5 h-3.5" />
              </span>
              <span className="text-left leading-tight">
                <span className="text-primary font-medium">Ask my AI</span> anything about my work
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all shrink-0" />
            </button>
          </div>

          {/* ── photo column ── */}
          <div
            className="flex justify-center lg:justify-end"
            style={{
              opacity: mounted ? 1 : 0,
              animation: mounted ? "photoReveal 0.9s cubic-bezier(0.22,1,0.36,1) 300ms forwards" : "none",
            }}
          >
            <div className="relative">
              {/* outer glow ring */}
              <div className="absolute inset-0 rounded-full bg-primary/20 blur-3xl scale-110 animate-pulse-glow" />
              {/* second decorative ring */}
              <div className="absolute -inset-3 rounded-full border border-primary/15 animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
              {/* photo */}
              <div className="relative w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 rounded-full overflow-hidden border-2 border-primary/50 glow-teal">
                <Image
                  src="/ghani.png"
                  alt="Ghani Yusuf"
                  fill
                  className="object-cover object-top"
                  priority
                />
              </div>
              {/* badge */}
              <div
                className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap px-4 py-2 rounded-full bg-card border border-primary/40 text-xs font-mono text-primary shadow-lg"
                style={{
                  animation: "heroReveal 0.6s ease forwards 800ms",
                  opacity: 0,
                }}
              >
                5 live AI tools · 4 weeks · ideas → production
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ── scrolling stats ticker ────────────────────────────────────────── */}
      <div className="relative overflow-hidden border-y border-border bg-secondary/30 py-3">
        <div className="ticker-track">
          {[
            "5 AI Tools Built", "5.4M Rows Validated", "86% Classification Accuracy",
            "~185 Hours Saved", "1,240+ Tickets Routed", "30% Faster Onboarding",
            "10+ Years at Singular", "APAC · EMEA · Americas", "100+ Agents Briefed Daily",
            "2 Weeks Deploy Time", "4 Feedback Dimensions", "30 Enterprise Integrations",
            "5 AI Tools Built", "5.4M Rows Validated", "86% Classification Accuracy",
            "~185 Hours Saved", "1,240+ Tickets Routed", "30% Faster Onboarding",
            "10+ Years at Singular", "APAC · EMEA · Americas", "100+ Agents Briefed Daily",
            "2 Weeks Deploy Time", "4 Feedback Dimensions", "30 Enterprise Integrations",
          ].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-2 text-xs font-mono text-muted-foreground shrink-0">
              <span className="h-1.5 w-1.5 rounded-full bg-primary inline-block" />
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── CORTEX agentic AI ────────────────────────────────────────────── */}
      <CortexAgent />

      {/* ── featured work / case studies ─────────────────────────────────── */}
      <FeaturedWork />

      {/* ── impact band (truthful positioning) + social proof (dormant until real quotes) ── */}
      <ImpactBand />
      <Testimonials />

      {/* ── AI workflow I follow ─────────────────────────────────────────── */}
      <WorkflowStrip />

      {/* ── SAGE MVP cinematic crawl ─────────────────────────────────────── */}
      <SAGEMVPCrawl />

      {/* ── impact numbers ───────────────────────────────────────────────── */}
      <section id="impact" className="py-20 bg-secondary/20">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>Impact by Numbers</SectionLabel>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {impactNumbers.map((n, i) => (
              <StatCard key={n.label} {...n} delay={i * 70} />
            ))}
          </div>
        </div>
      </section>

      {/* ── ai tools ─────────────────────────────────────────────────────── */}
      <section id="tools" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>AI Tools Built</SectionLabel>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-3">
              5 Production Tools in{" "}
              <span className="text-gradient">4 Weeks</span>
            </h2>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Each tool targets a real Customer Experience org pain point — spanning Solutions,
              Support, Integration, and Consulting Engineers. All live in production,
              all measuring impact across the full CX org.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {aiTools.map((t, i) => (
              <ToolCard key={t.name} tool={t} delay={i * 90} />
            ))}
          </div>
        </div>
      </section>

      {/* ── expertise ────────────────────────────────────────────────────── */}
      <ExpertiseGrid />

      {/* ── experience ───────────────────────────────────────────────────── */}
      <section id="experience" className="py-20">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>Experience</SectionLabel>
          <div className="space-y-5">
            {experience.map((exp, i) => (
              <ExperienceCard key={exp.company} exp={exp} delay={i * 100} />
            ))}
          </div>
          <div className="mt-6 p-4 rounded-xl bg-secondary/30 border border-border text-sm text-muted-foreground text-center">
            🎓 B.Tech Computer Science · JNTU · 2008–2012
          </div>
        </div>
      </section>

      <Separator className="opacity-30" />

      {/* ── skills ───────────────────────────────────────────────────────── */}
      <section id="skills" className="py-20 bg-secondary/10">
        <div className="max-w-6xl mx-auto px-6">
          <SectionLabel>Skills &amp; Expertise</SectionLabel>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.map((group, i) => (
              <SkillGroup key={group.category} group={group} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* ── how I operate (pillars) ──────────────────────────────────────── */}
      <Pillars />

      {/* ── cta ──────────────────────────────────────────────────────────── */}
      <section id="contact" className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 grid-dots opacity-40" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
        <div className="relative max-w-2xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="font-bold text-sm" style={{ color: "var(--orange)" }}>—</span>
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: "var(--orange)" }}>Work Together</span>
          </div>
          <h2 className="text-4xl font-bold mb-4">
            Let&apos;s build something{" "}
            <span className="text-gradient">that ships</span>
          </h2>
          <div className="text-left max-w-xl mx-auto mb-8 pl-4 border-l-2" style={{ borderColor: "var(--primary)" }}>
            <p className="text-muted-foreground text-base leading-relaxed">
              I&apos;m an operator who builds — close enough to the customer to feel the friction,
              technical enough to delete it in code. If you&apos;re working on AI transformation,
              applied-AI / forward-deployed engineering, or solutions &amp; automation leadership —
              and you want someone who ships production systems fast —
              <strong className="text-foreground"> let&apos;s talk.</strong>
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={BOOKING_URL}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition-all glow-teal text-sm"
            >
              <CalendarClock className="w-4 h-4" /> Book a 15-min call
            </a>
            <a
              href="https://www.linkedin.com/in/ghaniyusuf/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
            >
              Connect on LinkedIn ↗
            </a>
            <a
              href="mailto:yusufghani4@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-border text-sm text-muted-foreground hover:text-foreground hover:border-primary/50 transition-all"
            >
              yusufghani4@gmail.com
            </a>
          </div>
        </div>
      </section>

      {/* ── footer ───────────────────────────────────────────────────────── */}
      <footer className="border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-6">
          <p className="flex flex-wrap items-center justify-center gap-2 text-sm text-center text-muted-foreground mb-5">
            <Rocket className="w-4 h-4 text-primary shrink-0" />
            <span>
              I engineer solutions that create <span className="text-gradient font-semibold">impact</span>,
              drive <span style={{ color: "var(--primary)" }}>efficiency</span> and scale with{" "}
              <span style={{ color: "var(--orange)" }}>purpose</span>.
            </span>
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
            <span>© 2026 Ghani Yusuf · Bengaluru, India</span>
            <span className="font-mono">AI Solutions Architect &amp; Builder · Singular</span>
          </div>
        </div>
      </footer>

      {/* floating AI assistant — grounded in the case studies */}
      <AskWidget />
    </div>
  );
}
