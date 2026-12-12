import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  Search,
  X,
  CalendarDays
} from "lucide-react";
import { Button } from "@/components/ui/button";
import SEOTags from "@/components/SEOTags";
import Breadcrumb from "@/components/Breadcrumb";
import { useCalBooking } from "@/hooks/useCalBooking";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useProductCheckout } from "@/contexts/ProductCheckoutContext";

const softwareProducts = [
  {
    id: "travel-crm",
    title: "Brandex Travel CRM & Itinerary Platform",
    badge: "SaaS Subscription",
    category: "Travel Tech & CRM",
    pricing: {
      type: "subscription",
      regularPrice: "₹2,000/mo",
      discountPrice: "₹1,500",
      cadence: "/month",
      savings: "Save ₹500/mo • ₹50/day",
      offerLabel: "Launch Offer (25% OFF)",
      ctaText: "Get Travel CRM (₹1,500/mo)",
      buyUrl: "/contact?service=Travel%20CRM%20Standard"
    },
    heroImage: "/projects/travel-crm/travel-crm-pdf-builder-preview.webp",
    description: "All-in-one Travel CRM and Itinerary Automation Platform for travel agencies, tour operators, and destination management companies (DMCs). Auto-converts Word and PDF itineraries into structured, editable travel proposals with dynamic vector PDF generation.",
    keywords: [
      "Travel CRM software",
      "Travel agency CRM",
      "Tour operator itinerary software",
      "Automated travel itinerary generator",
      "Travel quotation management"
    ],
    highlights: [
      "AI & Document Parser: Turns raw Word/PDF itineraries into structured days automatically",
      "Dynamic Vector PDF Generation with agency white-labeling and banking QR codes",
      "Hotel & Activity Directory: Centralized database of destinations, rates, and inclusions",
      "Enquiry & Sales Pipeline: Capture leads from WhatsApp, email, and web with status tracking",
      "Zero setup fees, free data migration & dedicated onboarding support"
    ],
    productUrl: "/products/travel-crm",
    popular: true
  },
  {
    id: "invoice-builder",
    title: "Brandex Invoice Builder & Inventory Suite",
    badge: "Lifetime License (One-Time)",
    category: "Billing & Operations",
    pricing: {
      type: "lifetime",
      regularPrice: "₹8,000",
      discountPrice: "₹6,000",
      cadence: "Lifetime Access",
      savings: "Save ₹2,000 • Pay Once, Own Forever",
      offerLabel: "Launch Offer (25% OFF)",
      ctaText: "Get Lifetime License (₹6,000)",
      buyUrl: "/contact?service=Invoice%20Builder%20Lifetime"
    },
    heroImage: "/products/invoice-builder/brandex-invoice-builder-dashboard.webp",
    description: "Real-time invoicing, stock inventory synchronization, and revenue tracking software engineered for SMEs, agencies, freelancers, and growing retail businesses without recurring monthly subscription fees.",
    keywords: [
      "Invoice software India",
      "GST billing software",
      "Invoice builder with inventory",
      "Lifetime invoice software without subscription",
      "Small business billing system"
    ],
    highlights: [
      "Pay Once, Own Forever: Lifetime license with zero recurring monthly subscription costs",
      "Live Invoicing with Auto Tax & GST Calculations: Line-item discounts and dynamic UPI QR",
      "Inventory & SKU Stock Sync: Automatic stock decrement upon invoice generation",
      "12+ Professional PDF Templates: Clean Minimal, Corporate Blue, and Modern Dark styles",
      "Customer Directory & Payment Status: Instant Paid, Pending, and Overdue tracking"
    ],
    productUrl: "/products/invoice-builder",
    popular: false
  },
  {
    id: "squirrel-mac-storage",
    title: "Squirrel — Mac Storage Manager",
    badge: "macOS Utility",
    category: "Developer & System Tools",
    pricing: {
      type: "lifetime",
      regularPrice: "₹1,500",
      discountPrice: "Free / Open",
      cadence: "macOS App",
      savings: "Lightweight • Native macOS",
      offerLabel: "Early Access",
      ctaText: "Request Access / Download",
      buyUrl: "/contact?service=Squirrel%20Mac%20Storage"
    },
    heroImage: "/products/squirrel-storage-optimizer.jpg",
    description: "Lightweight macOS storage analyzer and cleaner built to help developers and Mac users reclaim disk space from caches, build artifacts, and redundant files.",
    keywords: [
      "Mac storage cleaner",
      "macOS disk analyzer",
      "Squirrel Mac utility"
    ],
    highlights: [
      "Fast disk usage breakdown for developer caches, node_modules, and system clutter",
      "Safe cleanup workflow with clear preview before deleting files",
      "Lightweight native performance with zero background bloat"
    ],
    productUrl: "/contact?service=Squirrel%20Mac%20Storage",
    popular: false
  },
  {
    id: "voxquest-crm",
    title: "VoxQuest — Voice Dictation & Meeting Assistant",
    badge: "Desktop App",
    category: "AI & Productivity",
    pricing: {
      type: "lifetime",
      regularPrice: "Custom",
      discountPrice: "Offline-First",
      cadence: "macOS App",
      savings: "100% On-Device Privacy",
      offerLabel: "v0.1.0",
      ctaText: "Request VoxQuest Access",
      buyUrl: "/contact?service=VoxQuest"
    },
    heroImage: "/products/voxquest-voice-dictation.jpg",
    description: "100% offline voice dictation and meeting assistant for macOS. Press ⌘+K anywhere to dictate naturally, auto-capture Google Meet, Zoom & Teams calls, and generate executive summaries on-device.",
    keywords: [
      "VoxQuest",
      "Offline voice dictation",
      "AI meeting assistant macOS"
    ],
    highlights: [
      "Global ⌘+K Voice Dictation: Hold-to-talk or tap-to-toggle into any app",
      "Meeting Assistant: Dual-stream transcription & summaries for Meet, Zoom, and Teams",
      "100% Offline & Private: On-device processing with custom dictionary & dictation modes"
    ],
    productUrl: "/contact?service=VoxQuest",
    popular: false
  }
];

const upcomingProducts = [
  {
    title: "AI WhatsApp Lead Dispatcher & Triage Bot",
    category: "Autonomous Sales AI",
    status: "In Development",
    desc: "Autonomous Meta Cloud API webhook engine that qualifies incoming customer enquiries on WhatsApp, syncs leads to your CRM, and schedules meetings 24/7.",
    eta: "Q4 2026",
    tag: "Waitlist Open"
  },
  {
    title: "Brandex Zero-Trust Security Sentinel",
    category: "Cybersecurity & Compliance",
    status: "Beta Testing",
    desc: "Automated vulnerability scanner and DPDP compliance auditing engine designed for Indian SMEs and tech startups.",
    eta: "Q4 2026",
    tag: "Private Beta"
  }
];

export default function Products() {
  useScrollReveal();
  const { openBooking } = useCalBooking();
  const { openCheckout } = useProductCheckout();
  const [activeTab, setActiveTab] = useState<"all" | "subscription" | "lifetime">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [quickViewProduct, setQuickViewProduct] = useState<(typeof softwareProducts)[0] | null>(null);

  const filteredProducts = softwareProducts.filter((p) => {
    const matchesTab = activeTab === "all" || p.pricing.type === activeTab;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q);
    return matchesTab && matchesSearch;
  });

  return (
    <article className="min-h-screen bg-background text-foreground">
      {/* ── SEO Metadata & Rich Structured Data ── */}
      <SEOTags
        title="Software Products, macOS Utilities & AI Tools | Brandex"
        description="Explore software products by Brandex: Travel CRM (₹1,500/mo), Invoice Builder (₹6,000 Lifetime), Squirrel Mac Storage Manager, and VoxQuest Offline Voice Dictation."
        keywords="Brandex software products, Travel CRM software, Invoice Builder GST, Squirrel Mac storage cleaner, VoxQuest offline voice dictation, AI meeting assistant macOS, SaaS tools Bangalore"
        canonicalUrl="https://www.brandex.co.in/products"
        type="website"
        image="https://www.brandex.co.in/og/services.png"
        schema={{
          "@type": "ItemList",
          "@id": "https://www.brandex.co.in/products#catalog",
          "name": "Brandex Commercial Software Products Catalog",
          "description": "Production software products, SaaS applications, and lifetime business tools built and sold by Brandex.",
          "itemListElement": softwareProducts.map((p, idx) => ({
            "@type": "ListItem",
            "position": idx + 1,
            "name": p.title,
            "description": p.description,
            "url": `https://www.brandex.co.in${p.productUrl}`
          }))
        }}
      />

      {/* ── Top Hero Section (Compact) ── */}
      <header className="relative pt-3 sm:pt-4 pb-5 sm:pb-6 border-b border-border/40 bg-background overflow-hidden">
        <div className="container mx-auto px-4 sm:px-6 relative z-10">
          <Breadcrumb items={[{ label: "Software Products" }]} className="mb-2.5" />

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl space-y-1.5">
              <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-foreground leading-tight">
                Software Built to Run &amp; Scale Your Business
              </h1>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Ready-to-deploy software products by Brandex — flexible monthly subscriptions or one-time lifetime licenses.
              </p>
            </div>

            {/* Quick Filter Tabs */}
            <div className="flex items-center gap-2 bg-card p-1.5 rounded-xl border border-border/70 shadow-sm shrink-0 self-start lg:self-end">
              <button
                onClick={() => setActiveTab("all")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${activeTab === "all"
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                All Products ({softwareProducts.length})
              </button>
              <button
                onClick={() => setActiveTab("subscription")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${activeTab === "subscription"
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                Monthly Subscriptions
              </button>
              <button
                onClick={() => setActiveTab("lifetime")}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${activeTab === "lifetime"
                    ? "bg-accent text-accent-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                Lifetime Licenses
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main Products Catalog (Search + Compact Grid + Quick View) ── */}
      <section className="py-6 lg:py-8 bg-background relative">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Instant Search Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
            <div className="relative flex-1 max-w-md">
              <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, tools, or categories..."
                className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm bg-card border border-border/80 rounded-xl focus:outline-none focus:border-[#475fd1] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  <X size={14} />
                </button>
              )}
            </div>
            <p className="text-xs text-muted-foreground font-medium">
              Showing {filteredProducts.length} of {softwareProducts.length} products
            </p>
          </div>

          {/* Compact Responsive Catalog Grid */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-12 border border-dashed border-border rounded-2xl">
              <p className="text-sm text-muted-foreground mb-2">No products match "{searchQuery}".</p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveTab("all");
                }}
                className="text-xs font-semibold text-[#475fd1] hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredProducts.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setQuickViewProduct(item)}
                  className="group bg-card border border-slate-200/80 hover:border-[#475fd1]/40 rounded-2xl overflow-hidden shadow-2xs hover:shadow-lg hover:shadow-slate-900/[0.04] hover:-translate-y-0.5 transition-all duration-200 flex flex-col cursor-pointer"
                >
                  {/* Compact Thumbnail */}
                  <div className="aspect-[16/9] max-h-44 w-full bg-secondary border-b border-border/60 relative overflow-hidden">
                    <img
                      src={item.heroImage}
                      alt={item.title}
                      className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      loading="lazy"
                    />
                    {item.popular && (
                      <span className="absolute top-2.5 right-2.5 bg-[#475fd1] text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-xs">
                        Flagship
                      </span>
                    )}
                  </div>

                  {/* Compact Body */}
                  <div className="p-4 flex flex-col flex-1">
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#475fd1] bg-[#475fd1]/10 px-2 py-0.5 rounded-md">
                        {item.category}
                      </span>
                      <span className="text-[10px] font-semibold text-emerald-600">
                        {item.pricing.offerLabel}
                      </span>
                    </div>

                    <h2 className="font-display text-base font-bold text-foreground group-hover:text-[#475fd1] transition-colors line-clamp-1 mb-1">
                      {item.title}
                    </h2>

                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed mb-4 flex-1">
                      {item.description}
                    </p>

                    <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
                      <div className="flex items-baseline gap-1.5 tabular-nums">
                        <span className="font-display text-lg font-extrabold text-foreground">
                          {item.pricing.discountPrice}
                        </span>
                        <span className="text-[11px] text-muted-foreground">
                          {item.pricing.cadence}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#475fd1] text-white text-xs font-semibold group-hover:bg-[#374bb3] transition-colors">
                        <span>Quick View</span>
                        <ArrowRight size={13} className="group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── Quick View Modal (Zero Page-Jump Friction) ── */}
      <AnimatePresence>
        {quickViewProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-slate-950/65 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-6"
            onClick={() => setQuickViewProduct(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card border border-border rounded-t-2xl sm:rounded-2xl max-w-4xl w-full max-h-[88vh] overflow-y-auto p-5 sm:p-7 shadow-2xl relative"
            >
              <button
                type="button"
                onClick={() => setQuickViewProduct(null)}
                aria-label="Close quick view"
                className="sticky top-0 float-right z-10 p-1.5 rounded-lg bg-secondary text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X size={16} />
              </button>

              <div className="grid md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-5">
                  <div className="aspect-[16/10] w-full rounded-xl overflow-hidden border border-border/70 bg-secondary">
                    <img
                      src={quickViewProduct.heroImage}
                      alt={quickViewProduct.title}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                </div>

                <div className="md:col-span-7 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[#475fd1] uppercase tracking-wider px-2.5 py-0.5 bg-[#475fd1]/10 rounded-full">
                      {quickViewProduct.badge}
                    </span>
                    <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-600">
                      {quickViewProduct.pricing.offerLabel}
                    </span>
                  </div>

                  <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
                    {quickViewProduct.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {quickViewProduct.description}
                  </p>

                  <div className="flex flex-wrap items-baseline gap-2.5 py-2.5 border-y border-border/60">
                    <span className="text-sm font-bold text-muted-foreground/60 line-through">
                      {quickViewProduct.pricing.regularPrice}
                    </span>
                    <span className="font-display text-2xl font-extrabold text-foreground">
                      {quickViewProduct.pricing.discountPrice}
                    </span>
                    <span className="text-[#475fd1] font-semibold text-xs">
                      {quickViewProduct.pricing.cadence}
                    </span>
                    <span className="text-xs font-medium text-emerald-600 ml-auto">
                      {quickViewProduct.pricing.savings}
                    </span>
                  </div>

                  <ul className="space-y-1.5">
                    {quickViewProduct.highlights.slice(0, 4).map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-foreground/85">
                        <CheckCircle2 size={14} className="text-emerald-500 shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button
                  onClick={() => {
                    const p = quickViewProduct;
                    setQuickViewProduct(null);
                    openCheckout({
                      productId: p.id,
                      title: p.title,
                      price: p.id === "invoice-builder" ? 6000 : 1500,
                      regularPrice: p.id === "invoice-builder" ? 8000 : 2000,
                      cadence: p.pricing.cadence,
                      badge: p.pricing.offerLabel,
                      description: p.description,
                    });
                  }}
                  size="lg"
                  className="bg-[#475fd1] text-white hover:bg-[#374bb3] font-semibold text-sm px-5 h-10 cursor-pointer"
                >
                  {quickViewProduct.pricing.ctaText} <ArrowRight size={14} className="ml-1.5" />
                </Button>

                <Button
                  asChild
                  size="lg"
                  className="border border-border bg-card text-foreground hover:bg-secondary text-sm font-semibold h-10 px-4 cursor-pointer"
                >
                  <Link to={quickViewProduct.productUrl}>
                    Full Details
                  </Link>
                </Button>

                <button
                  onClick={() => {
                    setQuickViewProduct(null);
                    openBooking();
                  }}
                  className="text-xs font-semibold text-muted-foreground hover:text-foreground flex items-center gap-1.5 underline underline-offset-4 py-2 cursor-pointer"
                >
                  <CalendarDays size={14} className="text-[#475fd1]" />
                  Book Demo
                </button>
              </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Distinct Cross-Link: Case Studies & Custom Services ── */}
      <section className="py-14 bg-secondary/30 border-t border-border/60">
        <div className="container mx-auto px-6">
          <div className="bg-card border border-border/70 rounded-3xl p-8 sm:p-10 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="text-[11px] font-bold text-accent uppercase tracking-widest">
                Looking for Bespoke Engineering?
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                Need Custom Software or Want to See Our Past Client Work?
              </h3>
              <p className="text-sm text-muted-foreground max-w-2xl">
                In addition to our software products, Brandex designs, builds, and maintains custom web architectures, automated enterprise portals, and mobile platforms for businesses worldwide.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold shadow-md">
                <Link to="/case-studies">
                  Explore Client Case Studies <ArrowRight size={15} className="ml-1.5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-border hover:bg-secondary font-medium">
                <Link to="/services">View Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Upcoming Software Suite (In Active Development) ── */}
      <section className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-2.5">
              R&amp;D Pipeline
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-3">
              Upcoming Software &amp; Automation Tools
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              New business software products currently undergoing beta testing and active engineering by the Brandex labs team.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {upcomingProducts.map((up) => (
              <div
                key={up.title}
                className="bg-card border border-border/70 rounded-2xl p-7 sm:p-8 flex flex-col justify-between shadow-sm hover:border-accent/30 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-accent uppercase tracking-wider px-2.5 py-0.5 bg-accent/10 rounded">
                      {up.category}
                    </span>
                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-secondary text-muted-foreground border border-border">
                      {up.tag} • ETA {up.eta}
                    </span>
                  </div>

                  <h3 className="font-display font-bold text-xl text-foreground">
                    {up.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    {up.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-border/50 flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-500 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    In Active Development
                  </span>

                  <Button asChild size="sm" variant="outline" className="border-border hover:bg-secondary text-xs">
                    <Link to="/contact?service=Software%20Waitlist">
                      Join Early Access Waitlist
                    </Link>
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Product FAQ ── */}
      <section className="py-16 bg-secondary/20 border-t border-border/60">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-semibold uppercase tracking-widest text-accent mb-2">
              Frequently Asked Questions
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
              Purchasing, Licensing &amp; Customization
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-card p-6 rounded-2xl border border-border/70 space-y-2">
              <h4 className="font-bold text-base text-foreground">How does the lifetime license for Invoice Builder work?</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                You make a single one-time payment of ₹6,000. You receive full lifetime access to generate unlimited invoices, manage inventory, and export PDFs with zero recurring monthly subscription charges.
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border/70 space-y-2">
              <h4 className="font-bold text-base text-foreground">Can Brandex customize these products for our specific business workflows?</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Yes! Because both Travel CRM and Invoice Builder are developed in-house by Brandex engineers, we can customize fields, add unique payment gateways, integrate custom ERPs, and tailor templates to your exact requirements.
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border/70 space-y-2">
              <h4 className="font-bold text-base text-foreground">How do I get started with Travel CRM?</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                You can start immediately for ₹1,500/month with zero setup fees. Our team assists with free itinerary file and hotel directory data migration to ensure your agency transitions seamlessly.
              </p>
            </div>

            <div className="bg-card p-6 rounded-2xl border border-border/70 space-y-2">
              <h4 className="font-bold text-base text-foreground">What kind of support is included?</h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All software products come with dedicated onboarding, technical documentation, bug warranty, and email/WhatsApp support directly from our Bangalore engineering office.
              </p>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
