import { useState, useEffect } from "react";

/* ── Icons (inline SVG) ──────────────────────────────────── */
const Icon = ({ name }) => {
  const icons = {
    zap: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" /></svg>),
    shield: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>),
    bar_chart: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><line x1="12" y1="20" x2="12" y2="10" /><line x1="18" y1="20" x2="18" y2="4" /><line x1="6" y1="20" x2="6" y2="16" /></svg>),
    users: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>),
    bell: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" /><path d="M13.73 21a2 2 0 0 1-3.46 0" /></svg>),
    globe: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><circle cx="12" cy="12" r="10" /><line x1="2" y1="12" x2="22" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" /></svg>),
    check: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><polyline points="20 6 9 17 4 12" /></svg>),
    arrow_right: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>),
    menu: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>),
    x: (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>),
    star: (<svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>),
    play: (<svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4"><polygon points="5 3 19 12 5 21 5 3" /></svg>),
  };
  return icons[name] || null;
};

const Logo = () => (
  <a href="#" className="flex items-center gap-2 group">
    <div className="w-8 h-8 rounded-lg bg-[#6C63FF] flex items-center justify-center shadow-[0_0_20px_rgba(108,99,255,0.4)] group-hover:shadow-[0_0_30px_rgba(108,99,255,0.6)] transition-shadow duration-300">
      <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" opacity=".6" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" opacity=".6" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" opacity=".3" />
      </svg>
    </div>
    <span className="font-display font-800 text-xl text-gray-900">Flow<span className="text-[#6C63FF]">Desk</span></span>
  </a>
);

/* Navbar */
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const links = [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Pricing", href: "#pricing" },
    { label: "Testimonials", href: "#testimonials" },
  ];
  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(0,0,0,0.06)]" : "bg-transparent"}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo />
          <nav className="hidden md:flex items-center gap-8">
            {links.map(({ label, href }) => (
              <a key={label} href={href} className="text-sm font-medium text-gray-600 hover:text-[#6C63FF] transition-colors duration-200 relative group">
                {label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-[#6C63FF] transition-all duration-300 group-hover:w-full rounded-full" />
              </a>
            ))}
          </nav>
          <div className="hidden md:flex items-center gap-3">
            <a href="#" className="text-sm font-medium text-gray-600 hover:text-[#6C63FF] transition-colors">Sign in</a>
            <a href="#pricing" className="inline-flex items-center gap-1.5 bg-[#6C63FF] text-white text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#5A52E0] transition-all duration-200 shadow-[0_0_20px_rgba(108,99,255,0.3)] hover:shadow-[0_0_30px_rgba(108,99,255,0.5)] hover:-translate-y-0.5">
              Get Started Free <Icon name="arrow_right" />
            </a>
          </div>
          <button className="md:hidden text-gray-600 hover:text-[#6C63FF] transition-colors" onClick={() => setMenuOpen(!menuOpen)}>
            <Icon name={menuOpen ? "x" : "menu"} />
          </button>
        </div>
      </div>
      <div className={`md:hidden bg-white border-t border-gray-100 overflow-hidden transition-all duration-300 ${menuOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"}`}>
        <div className="px-4 py-4 flex flex-col gap-2">
          {links.map(({ label, href }) => (
            <a key={label} href={href} onClick={() => setMenuOpen(false)} className="text-sm font-medium text-gray-700 py-2 hover:text-[#6C63FF] transition-colors">{label}</a>
          ))}
          <a href="#pricing" onClick={() => setMenuOpen(false)} className="mt-2 bg-[#6C63FF] text-white text-sm font-semibold px-4 py-2.5 rounded-lg text-center hover:bg-[#5A52E0] transition-colors">Get Started Free</a>
        </div>
      </div>
    </header>
  );
};

/* Dashboard Mockup */
const DashboardMockup = () => (
  <div className="relative w-full max-w-2xl mx-auto" style={{ animation: "float 6s ease-in-out infinite" }}>
    <div className="absolute inset-0 bg-[#6C63FF]/10 rounded-2xl blur-3xl scale-95 translate-y-4" />
    <div className="relative bg-white rounded-2xl shadow-[0_32px_80px_rgba(0,0,0,0.12)] border border-gray-100 overflow-hidden">
      <div className="bg-gray-50 border-b border-gray-100 px-4 py-3 flex items-center gap-2">
        <div className="w-3 h-3 rounded-full bg-red-400" />
        <div className="w-3 h-3 rounded-full bg-yellow-400" />
        <div className="w-3 h-3 rounded-full bg-green-400" />
        <div className="flex-1 mx-4 bg-gray-200 rounded-full h-5 flex items-center px-3">
          <span className="text-xs text-gray-400">app.flowdesk.io/dashboard</span>
        </div>
      </div>
      <div className="flex h-64">
        <div className="w-40 bg-gray-50 border-r border-gray-100 p-3 flex flex-col gap-1">
          {["Dashboard", "Projects", "Tasks", "Team", "Reports"].map((item, i) => (
            <div key={item} className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium ${i === 0 ? "bg-[#6C63FF] text-white" : "text-gray-500"}`}>
              <div className={`w-1.5 h-1.5 rounded-full ${i === 0 ? "bg-white" : "bg-gray-300"}`} />
              {item}
            </div>
          ))}
        </div>
        <div className="flex-1 p-4 flex flex-col gap-3">
          <div className="grid grid-cols-3 gap-2">
            {[{ label: "Active", val: "24", color: "text-[#6C63FF]" }, { label: "Done", val: "138", color: "text-green-500" }, { label: "Overdue", val: "3", color: "text-red-400" }].map(({ label, val, color }) => (
              <div key={label} className="bg-gray-50 rounded-lg p-2.5">
                <div className={`text-lg font-bold font-display ${color}`}>{val}</div>
                <div className="text-xs text-gray-400">{label}</div>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-1.5">
            {[{ task: "Design new onboarding flow", tag: "Design", done: true }, { task: "API integration review", tag: "Dev", done: false }, { task: "Q3 roadmap planning", tag: "Strategy", done: false }].map(({ task, tag, done }) => (
              <div key={task} className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-2">
                <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${done ? "bg-[#6C63FF] border-[#6C63FF]" : "border-gray-300"}`}>
                  {done && <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3"><polyline points="20 6 9 17 4 12" /></svg>}
                </div>
                <span className={`text-xs flex-1 ${done ? "line-through text-gray-400" : "text-gray-700"}`}>{task}</span>
                <span className="text-xs bg-[#6C63FF]/10 text-[#6C63FF] px-2 py-0.5 rounded-full font-medium">{tag}</span>
              </div>
            ))}
          </div>
          <div>
            <div className="flex justify-between text-xs text-gray-400 mb-1"><span>Sprint progress</span><span>72%</span></div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full w-[72%] bg-gradient-to-r from-[#6C63FF] to-[#8B85FF] rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="absolute -top-4 -right-4 bg-white border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] rounded-xl px-3 py-2 flex items-center gap-2">
      <div className="w-6 h-6 rounded-full bg-green-100 flex items-center justify-center">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
      </div>
      <span className="text-xs font-semibold text-gray-700">12 tasks completed today</span>
    </div>
    <div className="absolute -bottom-4 -left-4 bg-white border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] rounded-xl px-3 py-2">
      <div className="flex items-center gap-1.5">
        {[{ i: "AB", c: "#6C63FF" }, { i: "MK", c: "#8B85FF" }, { i: "JL", c: "#5A52E0" }].map(({ i, c }) => (
          <div key={i} className="w-6 h-6 rounded-full text-white text-[9px] font-bold flex items-center justify-center -ml-1 first:ml-0 border-2 border-white" style={{ backgroundColor: c }}>{i}</div>
        ))}
        <span className="text-xs font-medium text-gray-500 ml-1">Team active</span>
      </div>
    </div>
  </div>
);

/* Hero */
const Hero = () => (
  <section className="relative min-h-screen flex items-center pt-16 overflow-hidden bg-white">
    <div className="absolute inset-0 pointer-events-none">
      <div className="absolute top-20 right-0 w-[600px] h-[600px] bg-[#6C63FF]/5 rounded-full blur-3xl -translate-y-1/4 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-100/60 rounded-full blur-3xl translate-y-1/4 -translate-x-1/4" />
      <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: "radial-gradient(circle, #6C63FF 1px, transparent 1px)", backgroundSize: "32px 32px" }} />
    </div>
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-0 w-full">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-[#6C63FF]/8 border border-[#6C63FF]/20 text-[#6C63FF] text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
            <div className="w-1.5 h-1.5 bg-[#6C63FF] rounded-full animate-pulse" />
            Now with AI-powered task suggestions
          </div>
          <h1 className="font-display font-extrabold text-5xl sm:text-6xl lg:text-[64px] leading-[1.05] text-gray-900 mb-6">
            Ship projects<br />
            <span className="relative inline-block">
              <span className="relative z-10 text-[#6C63FF]">faster</span>
              <svg className="absolute -bottom-1 left-0 w-full" viewBox="0 0 200 12" fill="none"><path d="M2 9C50 3 100 1 198 9" stroke="#6C63FF" strokeWidth="3" strokeLinecap="round" opacity="0.3"/></svg>
            </span>
            {" "}as a team.
          </h1>
          <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-md">
            FlowDesk unifies your team's tasks, timelines, and conversations—so nothing slips through the cracks and everyone knows what to do next.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a href="#pricing" className="inline-flex items-center justify-center gap-2 bg-[#6C63FF] text-white font-semibold px-6 py-3.5 rounded-xl hover:bg-[#5A52E0] transition-all duration-200 shadow-[0_0_30px_rgba(108,99,255,0.35)] hover:shadow-[0_0_40px_rgba(108,99,255,0.5)] hover:-translate-y-0.5 text-sm">
              Start for free <Icon name="arrow_right" />
            </a>
            <a href="#how-it-works" className="inline-flex items-center justify-center gap-2 bg-gray-50 text-gray-700 font-semibold px-6 py-3.5 rounded-xl hover:bg-gray-100 transition-all duration-200 border border-gray-200 text-sm">
              <Icon name="play" /> See how it works
            </a>
          </div>
          <div className="mt-10 flex items-center gap-6">
            <div className="flex -space-x-2">
              {["#6C63FF", "#8B85FF", "#5A52E0", "#9B93FF"].map((c, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white flex items-center justify-center text-white text-[10px] font-bold" style={{ backgroundColor: c }}>
                  {["A","M","J","K"][i]}
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-0.5 mb-0.5">
                {[...Array(5)].map((_, i) => <span key={i} className="text-yellow-400"><Icon name="star" /></span>)}
              </div>
              <p className="text-xs text-gray-400"><span className="font-semibold text-gray-700">4.9/5</span> from 2,400+ teams</p>
            </div>
          </div>
        </div>
        <DashboardMockup />
      </div>
    </div>
  </section>
);

/* Features */
const features = [
  { icon: "zap", title: "Lightning-Fast Workflows", desc: "Automate repetitive handoffs and move tasks through stages without manual effort. Focus on what actually matters.", accent: "bg-yellow-50 text-yellow-600" },
  { icon: "users", title: "Real-Time Collaboration", desc: "Comment, assign, and update tasks live. Everyone sees changes instantly—no more stale spreadsheets or missed threads.", accent: "bg-blue-50 text-blue-600" },
  { icon: "bar_chart", title: "Insightful Reporting", desc: "Track velocity, spot bottlenecks, and forecast delivery dates with dashboards your stakeholders will love.", accent: "bg-green-50 text-green-600" },
  { icon: "shield", title: "Enterprise-Grade Security", desc: "SOC 2 Type II certified with SSO, SAML, and granular role permissions. Your data is always protected.", accent: "bg-red-50 text-red-600" },
  { icon: "bell", title: "Smart Notifications", desc: "AI filters out the noise and only pings you when it truly matters. Stay focused, not overwhelmed.", accent: "bg-purple-50 text-purple-600" },
  { icon: "globe", title: "500+ Integrations", desc: "Connect GitHub, Slack, Figma, Jira, and hundreds more in one click. FlowDesk plays nicely with your stack.", accent: "bg-indigo-50 text-indigo-600" },
];

const Features = () => (
  <section id="features" className="py-24 bg-gray-50/60">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <span className="inline-block text-[#6C63FF] text-sm font-semibold tracking-wide uppercase mb-3">Features</span>
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 mb-4">Everything your team needs</h2>
        <p className="text-lg text-gray-500 max-w-xl mx-auto">One platform to plan, track, and celebrate work—without juggling ten different tools.</p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map(({ icon, title, desc, accent }) => (
          <div key={title} className="group bg-white rounded-2xl p-6 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_48px_rgba(108,99,255,0.18)] hover:-translate-y-1.5 transition-all duration-300 cursor-default">
            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${accent} mb-5 group-hover:scale-110 transition-transform duration-300`}><Icon name={icon} /></div>
            <h3 className="font-display font-bold text-lg text-gray-900 mb-2">{title}</h3>
            <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* How It Works */
const steps = [
  { num: "01", title: "Create your workspace", desc: "Set up your team in minutes. Invite members, define roles, and connect your tools from our integration library." },
  { num: "02", title: "Plan your projects", desc: "Break work into tasks, assign owners, set due dates, and organise everything across boards, lists, or timelines." },
  { num: "03", title: "Ship with confidence", desc: "Track progress in real time, catch blockers early, and hit your delivery dates—every sprint, every time." },
];

const HowItWorks = () => (
  <section id="how-it-works" className="py-24 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <span className="inline-block text-[#6C63FF] text-sm font-semibold tracking-wide uppercase mb-3">Process</span>
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 mb-4">Up and running in minutes</h2>
        <p className="text-lg text-gray-500 max-w-xl mx-auto">No lengthy onboarding. No consultant needed. Just three steps to a calmer, more focused team.</p>
      </div>
      <div className="relative">
        <div className="hidden lg:block absolute top-12 left-[16.5%] right-[16.5%] h-px bg-gradient-to-r from-transparent via-[#6C63FF]/30 to-transparent" />
        <div className="grid lg:grid-cols-3 gap-10 lg:gap-4">
          {steps.map(({ num, title, desc }, i) => (
            <div key={num} className="relative flex flex-col items-center text-center group">
              <div className="relative mb-6">
                <div className="w-24 h-24 rounded-full bg-[#6C63FF]/6 flex items-center justify-center group-hover:bg-[#6C63FF]/10 transition-colors duration-300">
                  <div className="w-16 h-16 rounded-full bg-white border-2 border-[#6C63FF]/20 flex items-center justify-center shadow-[0_0_20px_rgba(108,99,255,0.15)] group-hover:border-[#6C63FF]/50 group-hover:shadow-[0_0_30px_rgba(108,99,255,0.3)] transition-all duration-300">
                    <span className="font-display font-extrabold text-2xl text-[#6C63FF]">{num}</span>
                  </div>
                </div>
                {i === 1 && <div className="absolute inset-0 rounded-full border-2 border-[#6C63FF]/20 animate-ping opacity-30" />}
              </div>
              <h3 className="font-display font-bold text-xl text-gray-900 mb-3">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed max-w-xs">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

/* Pricing */
const plans = [
  { name: "Free", price: "0", desc: "Perfect for small teams just getting started.", features: ["Up to 5 members", "10 active projects", "Basic reporting", "2 GB storage", "Community support"], cta: "Start for free", highlight: false },
  { name: "Pro", price: "18", desc: "Everything growing teams need to ship faster.", features: ["Unlimited members", "Unlimited projects", "Advanced analytics", "50 GB storage", "Priority support", "Custom workflows", "Time tracking"], cta: "Start 14-day trial", highlight: true, badge: "Most Popular" },
  { name: "Enterprise", price: "Custom", desc: "Tailored solutions for complex organisations.", features: ["Everything in Pro", "SSO & SAML", "Audit logs", "Custom SLA", "Dedicated CSM", "On-premise option"], cta: "Contact sales", highlight: false },
];

const Pricing = () => (
  <section id="pricing" className="py-24 bg-gray-50/60">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <span className="inline-block text-[#6C63FF] text-sm font-semibold tracking-wide uppercase mb-3">Pricing</span>
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 mb-4">Simple, transparent pricing</h2>
        <p className="text-lg text-gray-500 max-w-xl mx-auto">No hidden fees. Cancel anytime. Start free and upgrade when you're ready.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6 items-stretch">
        {plans.map(({ name, price, desc, features, cta, highlight, badge }) => (
          <div key={name} className={`relative flex flex-col rounded-2xl p-8 transition-all duration-300 ${highlight ? "bg-[#6C63FF] text-white shadow-[0_0_60px_rgba(108,99,255,0.35)] scale-[1.02]" : "bg-white border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_12px_48px_rgba(108,99,255,0.18)] hover:-translate-y-1"}`}>
            {badge && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                <span className="bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1 rounded-full">{badge}</span>
              </div>
            )}
            <div className="mb-6">
              <h3 className={`font-display font-bold text-xl mb-1 ${highlight ? "text-white" : "text-gray-900"}`}>{name}</h3>
              <p className={`text-sm mb-4 ${highlight ? "text-white/70" : "text-gray-500"}`}>{desc}</p>
              <div className="flex items-baseline gap-1">
                {price === "Custom"
                  ? <span className={`font-display font-extrabold text-4xl ${highlight ? "text-white" : "text-gray-900"}`}>Custom</span>
                  : <><span className={`font-display font-extrabold text-5xl ${highlight ? "text-white" : "text-gray-900"}`}>${price}</span><span className={`text-sm ${highlight ? "text-white/60" : "text-gray-400"}`}>/mo per user</span></>
                }
              </div>
            </div>
            <ul className="flex-1 flex flex-col gap-2.5 mb-8">
              {features.map(f => (
                <li key={f} className="flex items-center gap-2.5 text-sm">
                  <span className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${highlight ? "bg-white/20 text-white" : "bg-[#6C63FF]/10 text-[#6C63FF]"}`}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-3 h-3"><polyline points="20 6 9 17 4 12" /></svg>
                  </span>
                  <span className={highlight ? "text-white/85" : "text-gray-600"}>{f}</span>
                </li>
              ))}
            </ul>
            <a href="#" className={`block text-center font-semibold text-sm py-3 rounded-xl transition-all duration-200 ${highlight ? "bg-white text-[#6C63FF] hover:bg-gray-50 shadow-md hover:shadow-lg hover:-translate-y-0.5" : "bg-[#6C63FF] text-white hover:bg-[#5A52E0] shadow-[0_0_20px_rgba(108,99,255,0.3)] hover:shadow-[0_0_30px_rgba(108,99,255,0.5)] hover:-translate-y-0.5"}`}>{cta}</a>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* Testimonials */
const testimonials = [
  { initials: "SR", name: "Sofia Reyes", role: "Engineering Lead · Dropflow", quote: "FlowDesk replaced three tools for us. Our sprint velocity went up 40% in the first quarter. The reporting alone is worth every penny.", color: "bg-violet-500" },
  { initials: "MK", name: "Marcus Köhler", role: "Product Manager · Stelify", quote: "I've tried every PM tool out there. FlowDesk is the only one my whole team actually adopted without complaints. The UX is just delightful.", color: "bg-indigo-500" },
  { initials: "AT", name: "Aisha Tanaka", role: "CTO · Nodewise", quote: "We scaled from 8 to 60 engineers on FlowDesk. The permissions model and audit logs gave our compliance team exactly what they needed.", color: "bg-purple-500" },
];

const Testimonials = () => (
  <section id="testimonials" className="py-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <span className="inline-block text-[#6C63FF] text-sm font-semibold tracking-wide uppercase mb-3">Testimonials</span>
        <h2 className="font-display font-bold text-4xl sm:text-5xl text-gray-900 mb-4">Teams love FlowDesk</h2>
        <p className="text-lg text-gray-500 max-w-xl mx-auto">Join thousands of teams that deliver on time, every time.</p>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {testimonials.map(({ initials, name, role, quote, color }) => (
          <div key={name} className="group bg-gray-50 rounded-2xl p-6 border border-gray-100 hover:shadow-[0_12px_48px_rgba(108,99,255,0.18)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col">
            <div className="flex items-center gap-0.5 mb-4">
              {[...Array(5)].map((_, i) => <span key={i} className="text-yellow-400"><Icon name="star" /></span>)}
            </div>
            <blockquote className="text-gray-600 text-sm leading-relaxed flex-1 mb-6">"{quote}"</blockquote>
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}>{initials}</div>
              <div>
                <p className="font-semibold text-sm text-gray-900">{name}</p>
                <p className="text-xs text-gray-400">{role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

/* CTA Banner */
const CTABanner = () => (
  <section className="py-24 px-4 sm:px-6 lg:px-8">
    <div className="max-w-5xl mx-auto">
      <div className="relative bg-[#6C63FF] rounded-3xl px-8 py-16 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-black/10 rounded-full blur-3xl" />
          <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: "radial-gradient(circle, white 1px, transparent 1px)", backgroundSize: "28px 28px" }} />
        </div>
        <div className="relative">
          <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-white mb-4 leading-tight">Ready to flow, not flounder?</h2>
          <p className="text-white/75 text-lg mb-10 max-w-md mx-auto">Join 12,000+ teams already shipping smarter with FlowDesk. Free to start, no card required.</p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <input type="email" placeholder="Enter your work email" className="w-full sm:w-72 px-5 py-3.5 rounded-xl text-sm bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:bg-white/20 focus:border-white/40 transition-all duration-200" />
            <button className="w-full sm:w-auto bg-white text-[#6C63FF] font-bold text-sm px-6 py-3.5 rounded-xl hover:bg-gray-50 transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2">
              Get started free <Icon name="arrow_right" />
            </button>
          </div>
          <p className="text-white/40 text-xs mt-4">No credit card required · 14-day Pro trial · Cancel anytime</p>
        </div>
      </div>
    </div>
  </section>
);

/* Footer */
const Footer = () => {
  const columns = [
    { title: "Product", links: ["Features", "How It Works", "Pricing", "Changelog", "Roadmap"] },
    { title: "Company", links: ["About", "Blog", "Careers", "Press", "Contact"] },
    { title: "Resources", links: ["Documentation", "API Reference", "Community", "Templates", "Status"] },
    { title: "Legal", links: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"] },
  ];
  return (
    <footer className="bg-gray-900 text-gray-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 mb-12">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-[#6C63FF] flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5"><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" opacity=".6" /><rect x="3" y="14" width="7" height="7" rx="1.5" opacity=".6" /><rect x="14" y="14" width="7" height="7" rx="1.5" opacity=".3" /></svg>
              </div>
              <span className="font-display font-bold text-white text-lg">Flow<span className="text-[#8B85FF]">Desk</span></span>
            </div>
            <p className="text-sm leading-relaxed text-gray-500 max-w-[200px]">Project management built for modern, fast-moving teams.</p>
          </div>
          {columns.map(({ title, links }) => (
            <div key={title}>
              <h4 className="font-display font-bold text-white text-sm mb-4">{title}</h4>
              <ul className="flex flex-col gap-2.5">
                {links.map(link => (
                  <li key={link}><a href="#" className="text-sm text-gray-500 hover:text-white transition-colors duration-200">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">© {new Date().getFullYear()} FlowDesk Inc. All rights reserved.</p>
          <div className="flex items-center gap-4">
            {["Twitter", "LinkedIn", "GitHub"].map(s => (
              <a key={s} href="#" className="text-xs text-gray-600 hover:text-white transition-colors duration-200">{s}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

/* App */
export default function App() {
  return (
    <div className="bg-white">
      <style>{`
        @keyframes float { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }
        .font-display { font-family: 'Syne', sans-serif; }
      `}</style>
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <CTABanner />
      <Footer />
    </div>
  );
}
