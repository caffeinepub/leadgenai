import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  CheckCircle,
  Github,
  Linkedin,
  Mail,
  PlayCircle,
  Target,
  Twitter,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const FEATURES = [
  {
    icon: Target,
    num: "01",
    title: "ICP Builder",
    desc: "Define your ideal customer profile with precision. Target by industry, company size, geography, tech stack, and 50+ firmographic signals.",
  },
  {
    icon: Zap,
    num: "02",
    title: "AI Enrichment",
    desc: "Waterfall enrichment across Zoominfo, Apollo, Clay, and Icypeas to fill every data gap — emails, phones, LinkedIn, and technographics.",
  },
  {
    icon: BarChart3,
    num: "03",
    title: "Intent Scoring",
    desc: "Score every lead 0–100 based on behavioral signals, content engagement, hiring patterns, and real-time buying intent data.",
  },
  {
    icon: Mail,
    num: "04",
    title: "Omnichannel Campaigns",
    desc: "Automate personalized outreach via email, LinkedIn, and phone. AI-generated copy that converts at 3x industry benchmarks.",
  },
];

const PRICING = [
  {
    name: "Starter",
    price: "$49",
    period: "/mo",
    desc: "Perfect for solo founders and small teams just getting started.",
    features: [
      "500 leads/mo",
      "Basic ICP builder",
      "Email campaigns",
      "Standard enrichment",
      "CSV export",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
  {
    name: "Growth",
    price: "$149",
    period: "/mo",
    desc: "For growing sales teams ready to scale outbound.",
    features: [
      "2,500 leads/mo",
      "Advanced ICP builder",
      "Email + LinkedIn campaigns",
      "Waterfall enrichment",
      "Intent scoring",
      "CRM integrations",
      "AI Agent",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Pro",
    price: "$299",
    period: "/mo",
    desc: "For revenue teams that need maximum power and scale.",
    features: [
      "10,000 leads/mo",
      "Full ICP builder",
      "All channels + phone",
      "Priority enrichment",
      "Advanced intent scoring",
      "All CRM integrations",
      "Unlimited AI Agent",
      "Dedicated CSM",
    ],
    cta: "Start Free Trial",
    highlighted: false,
  },
];

const CHART_BARS = [40, 65, 45, 80, 70, 95];

function MockDashboard() {
  return (
    <div
      className="rounded-xl overflow-hidden shadow-2xl border border-gray-200"
      style={{ background: "#0F172A" }}
    >
      <div className="flex" style={{ minHeight: 320 }}>
        {/* Sidebar */}
        <div
          className="w-44 flex-shrink-0 p-4"
          style={{ background: "#0B1120", borderRight: "1px solid #1e293b" }}
        >
          <div className="flex items-center gap-2 mb-6">
            <div
              className="w-6 h-6 rounded"
              style={{ background: "#1D6FEA" }}
            />
            <span className="text-white text-xs font-bold">LeadGenAI</span>
          </div>
          {["Dashboard", "Leads", "ICP Builder", "Campaigns", "AI Agent"].map(
            (item, i) => (
              <div
                key={item}
                className={`flex items-center gap-2 px-2 py-1.5 rounded mb-1 text-xs ${
                  i === 0 ? "text-white" : "text-gray-500"
                }`}
                style={i === 0 ? { background: "#1D6FEA22" } : {}}
              >
                <div
                  className="w-3 h-3 rounded-sm"
                  style={{ background: i === 0 ? "#1D6FEA" : "#334155" }}
                />
                {item}
              </div>
            ),
          )}
        </div>
        {/* Main */}
        <div className="flex-1 p-4">
          <div className="grid grid-cols-3 gap-2 mb-4">
            {[
              ["1,247", "Total Leads"],
              ["892", "Enriched"],
              ["79", "Avg Score"],
            ].map(([v, l]) => (
              <div
                key={l}
                className="rounded p-2"
                style={{ background: "#1e293b" }}
              >
                <div className="text-white text-sm font-bold">{v}</div>
                <div className="text-gray-400 text-xs">{l}</div>
              </div>
            ))}
          </div>
          <div className="rounded p-3 mb-3" style={{ background: "#1e293b" }}>
            <div className="text-gray-400 text-xs mb-2">Leads Generated</div>
            <div className="flex items-end gap-1" style={{ height: 60 }}>
              {CHART_BARS.map((h) => (
                <div
                  key={h}
                  className="flex-1 rounded-sm"
                  style={{
                    height: `${h}%`,
                    background: h === 95 ? "#1D6FEA" : "#334155",
                  }}
                />
              ))}
            </div>
          </div>
          <div
            className="rounded overflow-hidden"
            style={{ background: "#1e293b" }}
          >
            {[
              ["Sarah Chen", "Stripe", "87"],
              ["Marcus Lee", "Figma", "72"],
              ["Amy Park", "Notion", "91"],
            ].map(([n, c, s]) => (
              <div
                key={n}
                className="flex items-center justify-between px-3 py-1.5 border-b text-xs"
                style={{ borderColor: "#334155" }}
              >
                <span className="text-gray-300">{n}</span>
                <span className="text-gray-500">{c}</span>
                <span
                  style={{ color: Number(s) >= 80 ? "#22c55e" : "#eab308" }}
                >
                  {s}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function LandingPage() {
  const navigate = useNavigate();

  const goToApp = () => navigate({ to: "/app/dashboard" });

  return (
    <div className="min-h-screen bg-white">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 flex items-center h-16 gap-8">
          <div className="flex items-center gap-2 mr-4">
            <div
              className="w-7 h-7 rounded-md flex items-center justify-center"
              style={{ background: "#1D6FEA" }}
            >
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg" style={{ color: "#0B1220" }}>
              LeadGenAI
            </span>
          </div>
          <nav className="hidden md:flex items-center gap-6 flex-1">
            {["Features", "Pricing", "Resources", "Integrations"].map(
              (item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
                >
                  {item}
                </a>
              ),
            )}
          </nav>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goToApp}
              className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors"
              data-ocid="nav.link"
            >
              Sign in
            </button>
            <Button
              onClick={goToApp}
              className="text-sm"
              style={{ background: "#1D6FEA" }}
              data-ocid="nav.primary_button"
            >
              Get Started Free
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 pt-20 pb-24">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge
              className="mb-6 text-xs font-medium"
              style={{
                background: "#EAF3FF",
                color: "#1D6FEA",
                border: "none",
              }}
            >
              Now with GPT-4 Turbo Intelligence
            </Badge>
            <h1
              className="text-5xl font-extrabold leading-tight mb-6"
              style={{ color: "#0B1220" }}
            >
              <span style={{ color: "#1D6FEA" }}>AI-Powered</span> Lead
              Generation at Scale
            </h1>
            <p className="text-lg mb-8" style={{ color: "#4B5563" }}>
              Find, enrich, score, and convert your ideal customers with AI that
              works 24/7. Automate your entire outbound pipeline from ICP to
              booked meeting.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button
                size="lg"
                onClick={goToApp}
                className="px-7"
                style={{ background: "#1D6FEA" }}
                data-ocid="hero.primary_button"
              >
                Start Free Trial <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <button
                type="button"
                className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
                data-ocid="hero.secondary_button"
              >
                <PlayCircle className="w-5 h-5" style={{ color: "#1D6FEA" }} />
                Watch How It Works
              </button>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <MockDashboard />
          </motion.div>
        </div>
      </section>

      {/* Trusted By */}
      <section className="border-y py-10" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-4xl mx-auto px-6 text-center">
          <p className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-6">
            Trusted by revenue teams at
          </p>
          <div className="flex flex-wrap justify-center items-center gap-10">
            {["Salesforce", "HubSpot", "Apollo", "Clay", "Zoominfo"].map(
              (name) => (
                <span key={name} className="text-lg font-bold text-gray-300">
                  {name}
                </span>
              ),
            )}
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="py-24"
        style={{ background: "#F3F8FC" }}
      >
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-4xl font-bold mb-4"
              style={{ color: "#0B1220" }}
            >
              Everything You Need to Dominate Outbound
            </h2>
            <p
              className="text-lg max-w-2xl mx-auto"
              style={{ color: "#4B5563" }}
            >
              Four intelligent modules that work together to fill your pipeline
              with qualified, ready-to-buy leads.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {FEATURES.map(({ icon: Icon, num, title, desc }) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-xl p-6 shadow-card"
              >
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
                  style={{ background: "#EAF3FF" }}
                >
                  <Icon className="w-5 h-5" style={{ color: "#1D6FEA" }} />
                </div>
                <div
                  className="text-xs font-bold mb-1"
                  style={{ color: "#1D6FEA" }}
                >
                  {num}
                </div>
                <h3 className="font-semibold mb-2" style={{ color: "#0B1220" }}>
                  {title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "#4B5563" }}
                >
                  {desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations */}
      <section id="integrations" className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-4xl font-bold mb-4"
              style={{ color: "#0B1220" }}
            >
              Integrated Growth
            </h2>
            <p className="text-lg" style={{ color: "#4B5563" }}>
              Connect your CRM and track every metric that matters.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border p-8"
              style={{ borderColor: "#E5E7EB" }}
            >
              <h3
                className="text-xl font-bold mb-2"
                style={{ color: "#0B1220" }}
              >
                Seamless CRM Integration
              </h3>
              <p className="text-sm mb-6" style={{ color: "#4B5563" }}>
                Bi-directional sync with Salesforce, HubSpot, and Pipedrive.
                Never lose a lead between systems.
              </p>
              <div className="space-y-3">
                {(
                  [
                    ["Salesforce", "Connected", true],
                    ["HubSpot", "Connected", true],
                    ["Pipedrive", "Not Connected", false],
                  ] as [string, string, boolean][]
                ).map(([name, status, connected]) => (
                  <div
                    key={name}
                    className="flex items-center justify-between p-3 rounded-lg"
                    style={{ background: "#F3F8FC" }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-8 h-8 rounded-md flex items-center justify-center"
                        style={{
                          background: connected ? "#dcfce7" : "#f3f4f6",
                        }}
                      >
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{
                            background: connected ? "#22c55e" : "#9ca3af",
                          }}
                        />
                      </div>
                      <span
                        className="text-sm font-medium"
                        style={{ color: "#0B1220" }}
                      >
                        {name}
                      </span>
                    </div>
                    <Badge
                      style={{
                        background: connected ? "#dcfce7" : "#f3f4f6",
                        color: connected ? "#16a34a" : "#6b7280",
                        border: "none",
                      }}
                    >
                      {status}
                    </Badge>
                  </div>
                ))}
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border p-8"
              style={{ borderColor: "#E5E7EB" }}
            >
              <h3
                className="text-xl font-bold mb-2"
                style={{ color: "#0B1220" }}
              >
                Performance Dashboard
              </h3>
              <p className="text-sm mb-6" style={{ color: "#4B5563" }}>
                Real-time metrics across every channel — from email open rates
                to booked meetings.
              </p>
              <div className="space-y-4">
                {(
                  [
                    ["Email Open Rate", 68, "#1D6FEA"],
                    ["Reply Rate", 34, "#22c55e"],
                    ["Meeting Booked", 12, "#eab308"],
                  ] as [string, number, string][]
                ).map(([label, val, color]) => (
                  <div key={label}>
                    <div className="flex justify-between text-sm mb-1">
                      <span style={{ color: "#4B5563" }}>{label}</span>
                      <span
                        className="font-semibold"
                        style={{ color: "#0B1220" }}
                      >
                        {val}%
                      </span>
                    </div>
                    <div
                      className="h-2 rounded-full"
                      style={{ background: "#E5E7EB" }}
                    >
                      <div
                        className="h-2 rounded-full"
                        style={{ width: `${val}%`, background: color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24" style={{ background: "#F3F8FC" }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <h2
              className="text-4xl font-bold mb-4"
              style={{ color: "#0B1220" }}
            >
              Simple, Transparent Pricing
            </h2>
            <p className="text-lg" style={{ color: "#4B5563" }}>
              Start free, scale when you're ready. No hidden fees.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {PRICING.map(
              ({ name, price, period, desc, features, cta, highlighted }) => (
                <motion.div
                  key={name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`rounded-2xl p-8 ${highlighted ? "shadow-xl" : "border"}`}
                  style={
                    highlighted
                      ? { background: "#1D6FEA" }
                      : { background: "white", borderColor: "#E5E7EB" }
                  }
                >
                  {highlighted && (
                    <Badge
                      className="mb-4 text-xs"
                      style={{
                        background: "rgba(255,255,255,0.2)",
                        color: "white",
                        border: "none",
                      }}
                    >
                      Most Popular
                    </Badge>
                  )}
                  <h3
                    className="font-bold text-xl mb-1"
                    style={{ color: highlighted ? "white" : "#0B1220" }}
                  >
                    {name}
                  </h3>
                  <div className="flex items-end gap-1 mb-3">
                    <span
                      className="text-4xl font-extrabold"
                      style={{ color: highlighted ? "white" : "#0B1220" }}
                    >
                      {price}
                    </span>
                    <span
                      className={`text-sm mb-1 ${highlighted ? "text-blue-100" : "text-gray-500"}`}
                    >
                      {period}
                    </span>
                  </div>
                  <p
                    className={`text-sm mb-6 ${highlighted ? "text-blue-100" : "text-gray-500"}`}
                  >
                    {desc}
                  </p>
                  <ul className="space-y-2 mb-8">
                    {features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <CheckCircle
                          className="w-4 h-4 flex-shrink-0"
                          style={{ color: highlighted ? "#bfdbfe" : "#1D6FEA" }}
                        />
                        <span
                          style={{ color: highlighted ? "#eff6ff" : "#4B5563" }}
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Button
                    onClick={goToApp}
                    className="w-full"
                    style={
                      highlighted
                        ? { background: "white", color: "#1D6FEA" }
                        : { background: "#1D6FEA", color: "white" }
                    }
                    data-ocid={`pricing.${name.toLowerCase()}.primary_button`}
                  >
                    {cta}
                  </Button>
                </motion.div>
              ),
            )}
          </div>
          <div
            className="rounded-2xl border p-8 bg-white flex items-center justify-between"
            style={{ borderColor: "#E5E7EB" }}
          >
            <div>
              <h3
                className="font-bold text-xl mb-1"
                style={{ color: "#0B1220" }}
              >
                Enterprise
              </h3>
              <p className="text-gray-500">
                Custom volume, SSO, dedicated infra, SLA guarantees, and
                white-glove onboarding.
              </p>
            </div>
            <Button
              variant="outline"
              onClick={goToApp}
              className="flex-shrink-0 ml-8"
              data-ocid="pricing.enterprise.primary_button"
            >
              Contact Sales <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t" style={{ borderColor: "#E5E7EB" }}>
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-5 gap-8 mb-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-7 h-7 rounded-md flex items-center justify-center"
                  style={{ background: "#1D6FEA" }}
                >
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span
                  className="font-bold text-lg"
                  style={{ color: "#0B1220" }}
                >
                  LeadGenAI
                </span>
              </div>
              <p className="text-sm text-gray-500 max-w-xs">
                AI-powered lead generation for modern revenue teams. Find,
                enrich, and convert at scale.
              </p>
              <div className="flex gap-3 mt-4">
                <Twitter className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer" />
                <Linkedin className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer" />
                <Github className="w-5 h-5 text-gray-400 hover:text-gray-600 cursor-pointer" />
              </div>
            </div>
            {(
              [
                ["Product", ["Features", "Pricing", "Changelog", "Roadmap"]],
                ["Resources", ["Docs", "Blog", "Case Studies", "Webinars"]],
                ["Company", ["About", "Careers", "Privacy", "Terms"]],
              ] as [string, string[]][]
            ).map(([col, links]) => (
              <div key={col}>
                <h4
                  className="font-semibold text-sm mb-3"
                  style={{ color: "#0B1220" }}
                >
                  {col}
                </h4>
                <ul className="space-y-2">
                  {links.map((l) => (
                    <li key={l}>
                      <button
                        type="button"
                        onClick={(e) => e.preventDefault()}
                        className="text-sm text-gray-500 hover:text-gray-800 bg-transparent border-0 p-0 cursor-pointer"
                      >
                        {l}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div
            className="border-t pt-6 flex items-center justify-between"
            style={{ borderColor: "#E5E7EB" }}
          >
            <p className="text-sm text-gray-400">
              © {new Date().getFullYear()}. Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                className="hover:underline"
              >
                caffeine.ai
              </a>
            </p>
            <p className="text-sm text-gray-400">All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
