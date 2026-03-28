"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { 
  Shield, Globe, Terminal, Bell, AlertTriangle, Server, FileCheck, 
  Sun, Lock, ChevronRight, ExternalLink, Mail, MessageSquare,
  Gamepad2, Hash, CheckCircle2, Clock, Zap, Activity, Database,
  Cpu, HardDrive, Network, Wifi, X, Menu, Star, GitFork, Package
} from "lucide-react";

function Github(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "Docs", href: "#" },
  { label: "Status", href: "#" },
  { label: "Pricing", href: "#" },
];

const socialLogos = [
  "GitHub", "Slack", "Discord", "Telegram", "Cloudflare", "DigitalOcean", "AWS", "Vercel"
];

const stats = [
  { value: "99.9%", label: "Uptime tracked" },
  { value: "< 30s", label: "Alert latency" },
  { value: "5+", label: "Check types" },
  { value: "MIT", label: "Open source" },
];

const steps = [
  {
    icon: Globe,
    title: "Add your monitors",
    description: "Enter a URL, IP, or domain. Choose HTTP, TCP, DNS, or Ping. Set your check interval and alert thresholds.",
  },
  {
    icon: Terminal,
    title: "Install the server agent",
    description: "One curl command installs the lightweight Node.js agent on any Linux or Windows server. CPU, RAM, Disk — all tracked instantly.",
    code: 'curl -fsSL https://get.watchtower.sh | bash',
  },
  {
    icon: Bell,
    title: "Get alerted instantly",
    description: "Connect Email, Telegram, Discord, or Slack. Get notified the moment something goes down — and again when it recovers.",
  },
];

const features = [
  {
    title: "Uptime Monitoring",
    description: "HTTP, HTTPS, TCP, DNS and Ping checks. Configurable intervals from 30 seconds to 1 hour.",
    tag: "5 protocols",
    span: "col-span-2",
    icon: Activity,
    color: "text-green-500",
  },
  {
    title: "Real-time Alerts",
    description: "Instant DOWN and RECOVERY alerts to Email, Telegram, Discord, Slack.",
    tag: "4 channels",
    icon: Bell,
    color: "text-amber-500",
  },
  {
    title: "SSL Monitoring",
    description: "Track expiry across all your domains. Get warned at 30, 14, 7 days.",
    tag: "Auto-renewal",
    icon: Lock,
    color: "text-blue-500",
  },
  {
    title: "Server Agent",
    description: "One-line install. Tracks CPU, RAM, Disk, Network in real time.",
    tag: "Linux & Windows",
    icon: Server,
    color: "text-purple-500",
  },
  {
    title: "Status Pages",
    description: "Beautiful public status pages with custom slugs. No extra config needed.",
    tag: "Custom domain",
    icon: FileCheck,
    color: "text-cyan-500",
  },
  {
    title: "Incident Management",
    description: "Every DOWN event creates an incident. Track duration, cause, and resolution.",
    tag: "Full history",
    span: "col-span-2",
    icon: AlertTriangle,
    color: "text-red-500",
  },
  {
    title: "Dark + Light Mode",
    description: "Full theme support. Looks great in any environment.",
    tag: "System sync",
    icon: Sun,
    color: "text-yellow-500",
  },
  {
    title: "Self-hosted + Free",
    description: "No vendor lock-in. Run on your own infrastructure. MIT licensed.",
    tag: "MIT License",
    icon: Lock,
    color: "text-emerald-500",
  },
];

const monitors = [
  { name: "api.example.com", type: "HTTP", uptime: 99.98, time: "142ms", ago: "2 min ago", status: "up" },
  { name: "dashboard.example.com", type: "HTTPS", uptime: 100, time: "89ms", ago: "1 min ago", status: "up" },
  { name: "db.internal", type: "TCP", uptime: 99.71, time: "4ms", ago: "3 min ago", status: "up" },
  { name: "mail.example.com", type: "SMTP", uptime: 98.2, time: "211ms", ago: "5 min ago", status: "up" },
  { name: "staging.example.com", type: "HTTP", uptime: 0, time: "--", ago: "Paused", status: "paused" },
  { name: "example.com", type: "PING", uptime: 100, time: "8ms", ago: "1 min ago", status: "up" },
];

const notificationChannels = [
  { icon: Mail, name: "Email", desc: "SMTP", color: "bg-blue-500" },
  { icon: MessageSquare, name: "Telegram", desc: "Bot API", color: "bg-cyan-500" },
  { icon: Gamepad2, name: "Discord", desc: "Webhooks", color: "bg-indigo-500" },
  { icon: Hash, name: "Slack", desc: "Webhooks", color: "bg-purple-500" },
];

const footerLinks = {
  Product: ["Monitors", "Servers", "SSL", "Status Pages", "Incidents"],
  Resources: ["Docs", "Changelog", "API Reference", "Self-hosting Guide"],
  Community: ["GitHub", "Discord", "Issues", "Contributing"],
};

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? "bg-black/80 backdrop-blur-xl border-b border-white/[0.06]" : "bg-transparent"
    }`}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-[#e85d35] rounded-lg flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-lg tracking-tight">WatchTower</span>
        </a>
        
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <a key={link.label} href={link.href} className="text-sm text-[#888] hover:text-white transition-colors">
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <a href="#" className="hidden sm:flex items-center gap-2 text-sm text-[#888] hover:text-white transition-colors">
            <Star className="w-4 h-4" />
            <span>2.1k</span>
          </a>
          <a href="#" className="bg-white text-black text-sm font-medium px-4 py-2 rounded-full hover:bg-gray-200 transition-colors">
            Start Monitoring
          </a>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden text-white">
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-[#111] border-t border-white/[0.06] px-6 py-4 flex flex-col gap-4">
          {navLinks.map(link => (
            <a key={link.label} href={link.href} className="text-sm text-[#888] hover:text-white transition-colors py-2">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 dot-grid opacity-50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,93,53,0.04)_0%,transparent_70%)]" />
      
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6"
        >
          <span className="text-[#e85d35] text-xs font-mono tracking-[0.15em] uppercase">
            For DevOps Teams & Indie Builders
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight"
        >
          <span className="text-white">Monitor everything.</span>
          <br />
          <span className="text-[#e85d35]">Know before they do.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-[#888] text-base md:text-lg max-w-2xl mx-auto mb-10"
        >
          WatchTower gives your team real-time uptime monitoring, server health tracking, SSL alerts, and incident management — self-hosted and free.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a href="#" className="bg-white text-black font-medium px-6 py-3 rounded-full hover:bg-gray-200 transition-colors flex items-center gap-2 group">
            Start Monitoring
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
          <a href="#" className="border border-white/20 text-white px-6 py-3 rounded-full hover:bg-white/10 transition-colors">
            View Live Demo
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-[#555] text-xs font-mono mb-16"
        >
          ★★★★★ Trusted by 500+ engineers · MIT License · Self-hosted
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative"
        >
          <div className="absolute -inset-4 bg-[radial-gradient(ellipse_at_center,rgba(232,93,53,0.15)_0%,transparent_70%)] blur-3xl" />
          <div className="relative bg-[#111] rounded-xl border border-white/[0.06] overflow-hidden animate-float shadow-2xl">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-[#0a0a0a]">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="ml-4 text-xs text-[#666] font-mono">dashboard.watchtower.sh</span>
            </div>
            <div className="p-4 font-mono text-xs">
              <div className="grid gap-1">
                {monitors.map((m, i) => (
                  <div key={i} className="flex items-center gap-4 px-3 py-2 hover:bg-white/[0.02] rounded">
                    <span className={`w-2 h-2 rounded-full ${m.status === 'up' ? 'bg-green-500' : m.status === 'down' ? 'bg-red-500' : 'bg-purple-500'}`} />
                    <span className="text-white min-w-[180px]">{m.name}</span>
                    <span className="text-[#666] min-w-[60px]">{m.type}</span>
                    <span className="text-green-500 min-w-[60px]">{m.uptime}%</span>
                    <span className="text-[#888] min-w-[60px]">{m.time}</span>
                    <span className="text-[#555]">{m.ago}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function SocialProof() {
  return (
    <section className="border-y border-white/[0.06] bg-[#111] py-8 overflow-hidden">
      <div className="text-center mb-6">
        <span className="text-[#555] text-xs font-mono tracking-[0.15em] uppercase">Trusted by fast-growing teams</span>
      </div>
      <div className="flex items-center justify-center gap-12 opacity-40">
        {socialLogos.map((logo, i) => (
          <span key={i} className="text-lg font-semibold text-white whitespace-nowrap">{logo}</span>
        ))}
      </div>
    </section>
  );
}

function StatsBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="border-b border-white/[0.06] bg-[#0a0a0a]">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className={`text-center ${i > 0 ? 'border-l border-white/[0.06]' : ''}`}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-4xl md:text-5xl font-bold text-white font-mono mb-2"
              >
                {stat.value}
              </motion.div>
              <div className="text-xs text-[#666] uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section className="py-24 bg-[#000]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#e85d35] text-xs font-mono tracking-[0.15em] uppercase">How it works</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">Integrates in minutes.</h2>
          <p className="text-[#888] max-w-xl mx-auto">
            Add your first monitor, install the server agent, and get alerted before your users notice anything is wrong.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            {steps.map((step, i) => (
              <motion.button
                key={i}
                onClick={() => setActiveStep(i)}
                className={`w-full text-left p-4 rounded-lg border transition-all duration-300 ${
                  activeStep === i 
                    ? 'bg-[#111] border-[#e85d35]/50' 
                    : 'bg-transparent border-white/[0.06] hover:border-white/[0.12]'
                }`}
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.99 }}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                    activeStep === i ? 'bg-[#e85d35]' : 'bg-[#1a1a1a]'
                  }`}>
                    <step.icon className={`w-5 h-5 ${activeStep === i ? 'text-white' : 'text-[#666]'}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className={`font-semibold mb-1 ${activeStep === i ? 'text-white' : 'text-[#666]'}`}>
                      {i + 1}. {step.title}
                    </h3>
                    <p className="text-sm text-[#888] leading-relaxed">{step.description}</p>
                    {step.code && (
                      <div className="mt-3 bg-[#0a0a0a] rounded px-3 py-2 font-mono text-xs border border-white/[0.06]">
                        <span className="text-[#666]">$ </span>
                        <span className="text-[#e85d35]">{step.code.split('https://')[0]}</span>
                        <span className="text-white">{step.code.split('https://')[1]}</span>
                      </div>
                    )}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-[radial-gradient(ellipse_at_center,rgba(232,93,53,0.1)_0%,transparent_70%)] blur-2xl" />
            <div className="relative bg-[#111] rounded-xl border border-white/[0.06] overflow-hidden min-h-[400px]">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-[#0a0a0a]">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="p-6">
                {activeStep === 0 && (
                  <div className="space-y-4">
                    <div className="text-xs text-[#666] mb-4">ADD NEW MONITOR</div>
                    <div className="space-y-3">
                      <input type="text" placeholder="URL or hostname" className="w-full bg-[#0a0a0a] border border-white/[0.06] rounded px-3 py-2 text-sm text-white placeholder:text-[#444]" />
                      <select className="w-full bg-[#0a0a0a] border border-white/[0.06] rounded px-3 py-2 text-sm text-white">
                        <option>HTTP</option>
                        <option>HTTPS</option>
                        <option>TCP</option>
                        <option>DNS</option>
                        <option>Ping</option>
                      </select>
                      <button className="w-full bg-[#e85d35] text-white py-2 rounded text-sm font-medium">Add Monitor</button>
                    </div>
                  </div>
                )}
                {activeStep === 1 && (
                  <div className="space-y-4">
                    <div className="text-xs text-[#666] mb-4">SERVER AGENT</div>
                    <div className="bg-[#0a0a0a] rounded p-4 font-mono text-sm">
                      <span className="text-[#666]">$ </span>
                      <span className="text-[#e85d35]">curl -fsSL </span>
                      <span className="text-white">https://get.watchtower.sh | bash</span>
                    </div>
                    <div className="grid grid-cols-2 gap-3 mt-4">
                      {['Ubuntu', 'Debian', 'CentOS', 'RHEL'].map(os => (
                        <div key={os} className="bg-[#0a0a0a] rounded px-3 py-2 text-xs text-[#666] text-center border border-white/[0.06]">{os}</div>
                      ))}
                    </div>
                  </div>
                )}
                {activeStep === 2 && (
                  <div className="space-y-4">
                    <div className="text-xs text-[#666] mb-4">NOTIFICATION CHANNELS</div>
                    <div className="space-y-2">
                      {['Email', 'Telegram', 'Discord', 'Slack'].map(channel => (
                        <div key={channel} className="flex items-center justify-between bg-[#0a0a0a] rounded px-3 py-2 border border-white/[0.06]">
                          <span className="text-sm text-white">{channel}</span>
                          <div className="w-8 h-4 bg-[#222] rounded-full relative">
                            <div className="absolute right-0.5 top-0.5 w-3 h-3 bg-[#444] rounded-full" />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function FeatureGrid() {
  return (
    <section id="features" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#e85d35] text-xs font-mono tracking-[0.15em] uppercase">Features</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">Built for production.</h2>
          <p className="text-[#888] max-w-xl mx-auto">
            Everything you need to monitor your stack. Nothing you don't.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className={`${feature.span || ''} bg-[#111] rounded-xl p-6 border border-white/[0.06] hover:border-white/[0.12] hover:shadow-[0_0_20px_rgba(232,93,53,0.06)] transition-all duration-300`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`w-10 h-10 rounded-lg bg-[#1a1a1a] flex items-center justify-center`}>
                  <feature.icon className={`w-5 h-5 ${feature.color}`} />
                </div>
                <span className="text-xs text-[#555] px-2 py-1 rounded bg-white/[0.03]">{feature.tag}</span>
              </div>
              <h3 className="font-semibold text-white mb-2">{feature.title}</h3>
              <p className="text-sm text-[#666] leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DashboardShowcase() {
  return (
    <section className="py-24 bg-[#000]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#e85d35] text-xs font-mono tracking-[0.15em] uppercase">Live Dashboard</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">Everything at a glance.</h2>
        </div>

        <div className="grid md:grid-cols-5 gap-8 items-center">
          <div className="md:col-span-2 space-y-4">
            {[
              "Real-time status grid with live WebSocket updates",
              "Response time charts (last 24h, 7d, 30d)",
              "90-day uptime visualization bar",
              "Server metrics with CPU/RAM/Disk gauges",
              "Incident log with duration tracking",
              "SSL certificate expiry timeline",
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <CheckCircle2 className="w-4 h-4 text-green-500" />
                <span className="text-[#888] text-sm">{item}</span>
              </motion.div>
            ))}
          </div>

          <div className="md:col-span-3">
            <div className="relative">
              <div className="absolute -inset-4 bg-[radial-gradient(ellipse_at_center,rgba(232,93,53,0.08)_0%,transparent_70%)] blur-2xl" />
              <div className="relative bg-[#111] rounded-xl border border-white/[0.06] overflow-hidden">
                <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06] bg-[#0a0a0a]">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <div className="p-6 space-y-6">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-[#0a0a0a] rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-white">99.9%</div>
                      <div className="text-xs text-[#666]">Uptime</div>
                    </div>
                    <div className="bg-[#0a0a0a] rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-white">142ms</div>
                      <div className="text-xs text-[#666]">Avg Response</div>
                    </div>
                    <div className="bg-[#0a0a0a] rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-white">6</div>
                      <div className="text-xs text-[#666]">Monitors</div>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#666] mb-2">90-DAY UPTIME</div>
                    <div className="flex gap-[2px]">
                      {[...Array(90)].map((_, i) => (
                        <div key={i} className={`flex-1 h-6 rounded-sm ${[2, 15, 33, 47, 58, 72, 89].includes(i) ? 'bg-red-500' : 'bg-green-500'}`} />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServerMonitoring() {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-[#e85d35] text-xs font-mono tracking-[0.15em] uppercase">Server Monitoring</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">Deep server visibility.</h2>
            <p className="text-[#888] mb-8">
              Install the agent once. Get lifetime metrics.
            </p>

            <div className="bg-[#111] rounded-xl p-6 border border-white/[0.06] mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Terminal className="w-4 h-4 text-[#e85d35]" />
                <span className="text-sm font-mono">Install</span>
              </div>
              <div className="bg-[#0a0a0a] rounded-lg p-4 font-mono text-sm border border-white/[0.06]">
                <span className="text-[#666]">$ </span>
                <span className="text-white">curl -fsSL https://get.watchtower.sh | bash</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {['Ubuntu', 'Debian', 'CentOS', 'RHEL', 'Alpine', 'Windows'].map(os => (
                <span key={os} className="text-xs text-[#666] px-3 py-1 rounded bg-white/[0.03] border border-white/[0.06]">{os}</span>
              ))}
            </div>
            <div className="flex gap-2 mt-2">
              {['amd64', 'arm64'].map(arch => (
                <span key={arch} className="text-xs text-[#e85d35] px-3 py-1 rounded bg-[#e85d35]/10 border border-[#e85d35]/20">{arch}</span>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-[radial-gradient(ellipse_at_center,rgba(232,93,53,0.1)_0%,transparent_70%)] blur-2xl animate-pulse-glow" />
            <div className="relative bg-[#111] rounded-xl border border-[#e85d35]/30 p-6">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/[0.06]">
                <div>
                  <div className="font-semibold text-white">prod-web-01</div>
                  <div className="text-xs text-[#666]">Ubuntu 22.04 · Online</div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                  <span className="text-xs text-[#666]">12s ago</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 mb-6">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#666]">CPU</span>
                    <span className="text-white font-mono">72%</span>
                  </div>
                  <div className="h-2 bg-[#0a0a0a] rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '72%' }}
                      viewport={{ once: true }}
                      className="h-full bg-purple-500 rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#666]">RAM</span>
                    <span className="text-white font-mono">58%</span>
                  </div>
                  <div className="h-2 bg-[#0a0a0a] rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '58%' }}
                      viewport={{ once: true }}
                      className="h-full bg-blue-500 rounded-full"
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#666]">Disk</span>
                    <span className="text-white font-mono">34%</span>
                  </div>
                  <div className="h-2 bg-[#0a0a0a] rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      whileInView={{ width: '34%' }}
                      viewport={{ once: true }}
                      className="h-full bg-amber-500 rounded-full"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="bg-[#0a0a0a] rounded p-3">
                  <div className="text-[#666] mb-1">Load Avg</div>
                  <div className="font-mono text-white">1.24 / 0.98 / 0.87</div>
                </div>
                <div className="bg-[#0a0a0a] rounded p-3">
                  <div className="text-[#666] mb-1">Network</div>
                  <div className="font-mono text-white">↑2.4 MB/s ↓8.1 MB/s</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatusPagePreview() {
  return (
    <section className="py-24 bg-[#000]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-[#e85d35] text-xs font-mono tracking-[0.15em] uppercase">Status Pages</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4 mb-4">Give your users confidence.</h2>
          <p className="text-[#888] max-w-xl mx-auto">
            Create public status pages in 30 seconds. Share a URL. That's it.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            <div className="absolute -inset-4 bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.08)_0%,transparent_70%)] blur-2xl" />
            <div className="relative bg-[#0f0f0f] rounded-xl border border-white/[0.06] overflow-hidden">
              <div className="bg-green-500/10 border-b border-green-500/20 px-6 py-4 text-center">
                <span className="text-green-500 font-semibold flex items-center justify-center gap-2">
                  <CheckCircle2 className="w-5 h-5" />
                  All Systems Operational
                </span>
              </div>
              <div className="p-6 space-y-4">
                {[
                  { name: 'API', uptime: 99.99, status: 'Operational' },
                  { name: 'Dashboard', uptime: 100, status: 'Operational' },
                  { name: 'Database', uptime: 99.95, status: 'Operational' },
                ].map((service, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-white/[0.04] last:border-0">
                    <div>
                      <div className="text-white font-medium">{service.name}</div>
                      <div className="text-xs text-[#666]">{service.status}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-white font-mono">{service.uptime}%</div>
                      <div className="flex gap-[1px] mt-1">
                        {Array(20).fill(0).map((_, j) => (
                          <div key={j} className="w-4 h-1 bg-green-500 rounded-sm" />
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="px-6 py-3 bg-[#0a0a0a] border-t border-white/[0.06] text-center">
                <span className="text-xs text-[#555] font-mono">status.yourcompany.com/s/my-app</span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mt-8">
            {['Custom slug', 'Auto-refresh', 'Incident history', 'No login required', 'Mobile friendly'].map((tag, i) => (
              <span key={i} className="text-xs text-[#666] px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06]">{tag}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function NotificationsSection() {
  return (
    <section className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Never miss an outage.</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {notificationChannels.map((channel, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.02, y: -4 }}
              className="bg-[#111] rounded-xl p-6 border border-white/[0.06] hover:border-white/[0.12] transition-all cursor-pointer group"
            >
              <div className={`w-12 h-12 rounded-lg ${channel.color} flex items-center justify-center mb-4 group-hover:shadow-lg transition-shadow`}>
                <channel.icon className="w-6 h-6 text-white" />
              </div>
              <div className="font-semibold text-white mb-1">{channel.name}</div>
              <div className="text-xs text-[#666]">{channel.desc}</div>
            </motion.div>
          ))}
        </div>

        <div className="max-w-md mx-auto">
          <div className="bg-[#111] rounded-xl border border-white/[0.06] overflow-hidden">
            <div className="bg-[#0a0a0a] px-4 py-3 border-b border-white/[0.06] flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-white" />
              </div>
              <div>
                <div className="text-xs text-white font-medium">WatchTower</div>
                <div className="text-[10px] text-[#666]">Bot</div>
              </div>
            </div>
            <div className="p-4 space-y-3">
              <div className="flex items-start gap-2">
                <span className="text-red-500 text-lg">🔴</span>
                <span className="text-white font-semibold text-sm">WatchTower Alert</span>
              </div>
              <div className="text-sm text-[#888]">
                <span className="text-white font-medium">api.example.com</span> is DOWN
              </div>
              <div className="text-xs text-[#666] space-y-1">
                <div>Response time: Timeout (30s)</div>
                <div>Incident started: 2 minutes ago</div>
              </div>
              <a href="#" className="text-xs text-cyan-500 hover:underline">View incident →</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function OpenSourceSection() {
  return (
    <section className="py-20 bg-[#111] border-y border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-xs font-mono px-3 py-1 rounded bg-[#e85d35]/10 text-[#e85d35] border border-[#e85d35]/20">MIT LICENSE</span>
            <h2 className="text-3xl font-bold mt-6 mb-4">100% open source. Forever free.</h2>
            <p className="text-[#888] mb-6">
              WatchTower is built in public. No usage limits, no paywalls, no tracking. Fork it, self-host it, modify it — it's yours.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-white hover:text-[#e85d35] transition-colors flex items-center gap-2">
                <Github className="w-4 h-4" />
                View on GitHub
                <ExternalLink className="w-3 h-3" />
              </a>
              <a href="#" className="text-white hover:text-[#e85d35] transition-colors flex items-center gap-2">
                <FileCheck className="w-4 h-4" />
                Read the Docs
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Star, value: '2.1k', label: 'Stars' },
              { icon: GitFork, value: '122', label: 'Forks' },
              { icon: Package, value: 'v1.6.0', label: 'Latest' },
              { icon: Lock, value: 'MIT', label: 'License' },
            ].map((stat, i) => (
              <div key={i} className="bg-[#0a0a0a] rounded-lg p-4 border border-white/[0.06]">
                <stat.icon className="w-5 h-5 text-[#e85d35] mb-2" />
                <div className="text-xl font-bold text-white">{stat.value}</div>
                <div className="text-xs text-[#666]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-32 bg-[#000] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(232,93,53,0.06)_0%,transparent_70%)]" />
      
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <span className="text-[#e85d35] text-xs font-mono tracking-[0.15em] uppercase">Get started in 5 minutes</span>
        <h2 className="text-3xl md:text-5xl font-bold mt-6 mb-6">Your stack deserves to be watched.</h2>
        <p className="text-[#888] text-lg mb-10">
          Self-hosted. Free forever. No account required.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <a href="#" className="bg-white text-black font-medium px-6 py-3 rounded-full hover:bg-gray-200 transition-colors flex items-center gap-2">
            Deploy with Docker
            <ChevronRight className="w-4 h-4" />
          </a>
          <a href="#" className="border border-white/20 text-white px-6 py-3 rounded-full hover:bg-white/10 transition-colors">
            Read the Docs
          </a>
        </div>

        <div className="inline-block bg-[#111] rounded-xl border border-white/[0.06] p-4 text-left">
          <div className="font-mono text-sm">
            <span className="text-[#666]">$ </span>
            <span className="text-white">docker run -d -p 3000:3000 -p 3001:3001 </span>
            <span className="text-[#e85d35]">watchtower/watchtower</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-white/[0.06] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#e85d35] rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg">WatchTower</span>
            </a>
            <p className="text-sm text-[#666] mb-4">
              Self-hosted uptime & infrastructure monitoring for developers.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-[#666] hover:text-white transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-[#666] hover:text-white transition-colors">
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2">
              {footerLinks.Product.map((link, i) => (
                <li key={i}><a href="#" className="text-sm text-[#666] hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              {footerLinks.Resources.map((link, i) => (
                <li key={i}><a href="#" className="text-sm text-[#666] hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Community</h4>
            <ul className="space-y-2">
              {footerLinks.Community.map((link, i) => (
                <li key={i}><a href="#" className="text-sm text-[#666] hover:text-white transition-colors">{link}</a></li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#555]">
            © 2025 WatchTower. MIT License. Built with ❤️ for the community.
          </p>
          <p className="text-xs text-[#555]">
            Made with Next.js + Node.js
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#000]">
      <Navbar />
      <Hero />
      <SocialProof />
      <StatsBar />
      <HowItWorks />
      <FeatureGrid />
      <DashboardShowcase />
      <ServerMonitoring />
      <StatusPagePreview />
      <NotificationsSection />
      <OpenSourceSection />
      <FinalCTA />
      <Footer />
    </main>
  );
}
