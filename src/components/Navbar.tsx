"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Bot,
  Database,
  Terminal,
  SlidersHorizontal,
  Inbox,
  BarChart3,
  BookOpen,
  FileCode,
  FileText,
  LifeBuoy,
  History,
  Layers,
  Headphones,
  Code2,
  TrendingUp,
  HeartHandshake,
  Building2,
} from "lucide-react";
import { ProductMegaMenu } from "./ProductMegaMenu";
import { SolutionsMegaMenu } from "./SolutionsMegaMenu";

type MobileSection = "product" | "resources" | "solutions" | null;

const MOBILE_PRODUCT_ITEMS = [
  { href: "/ai-agents", title: "AI Agents", desc: "Autonomous support agents", icon: Bot },
  { href: "/knowledge-base", title: "Agent Memory", desc: "Vector RAG on docs & PDFs", icon: Database },
  { href: "/ai-playground", title: "AI Playground", desc: "Prompt & model sandbox", icon: Terminal },
  { href: "/builder", title: "Builder", desc: "Customize & deploy widgets", icon: SlidersHorizontal },
  { href: "/inbox", title: "Inbox", desc: "Shared live & escalated inbox", icon: Inbox },
  { href: "/agent-analytics", title: "Agent Analytics", desc: "CSAT, resolution & latency", icon: BarChart3 },
];

const MOBILE_RESOURCES_ITEMS = [
  { href: "/docs/product", title: "Documentation", desc: "Platform guides & SDK setup", icon: BookOpen },
  { href: "/docs/developer/api-reference", title: "API Reference", desc: "REST, WebSocket & MCP", icon: FileCode },
  { href: "/blog", title: "Blog", desc: "AI research & articles", icon: FileText },
  { href: "/help-center", title: "Help Center", desc: "Customer support & FAQs", icon: LifeBuoy },
  { href: "/changelog", title: "Changelog", desc: "New features & releases", icon: History },
];

const MOBILE_SOLUTIONS_ITEMS = [
  { href: "/solutions/use-cases/customer-support", title: "Customer Support", desc: "Automate tier-1 tickets 24/7", icon: Headphones },
  { href: "/solutions/use-cases/technical-support", title: "Technical Support", desc: "Code-aware troubleshooting", icon: Code2 },
  { href: "/solutions/use-cases/sales-assistance", title: "Sales Assistance", desc: "Qualify inbound leads", icon: TrendingUp },
  { href: "/solutions/use-cases/customer-success", title: "Customer Success", desc: "Guided onboarding flows", icon: HeartHandshake },
  { href: "/solutions/use-cases", title: "All Use Cases", desc: "Explore every workflow", icon: Layers },
  { href: "/customers", title: "Industries & Customers", desc: "Enterprise teams using Yedii", icon: Building2 },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MobileSection>(null);
  const [productsOpen, setProductsOpen] = useState(false);
  const [solutionsOpen, setSolutionsOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);
  const productTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const solutionsTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const resourcesTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle click outside and Escape key to close open menus
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setProductsOpen(false);
        setSolutionsOpen(false);
        setResourcesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProductsOpen(false);
        setSolutionsOpen(false);
        setResourcesOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Safe hover debounce for Product mega menu
  const handleProductMouseEnter = () => {
    if (productTimeoutRef.current) {
      clearTimeout(productTimeoutRef.current);
      productTimeoutRef.current = null;
    }
    setResourcesOpen(false);
    setSolutionsOpen(false);
    setProductsOpen(true);
  };

  const handleProductMouseLeave = () => {
    productTimeoutRef.current = setTimeout(() => {
      setProductsOpen(false);
    }, 180);
  };

  // Safe hover debounce for Solutions mega menu
  const handleSolutionsMouseEnter = () => {
    if (solutionsTimeoutRef.current) {
      clearTimeout(solutionsTimeoutRef.current);
      solutionsTimeoutRef.current = null;
    }
    setProductsOpen(false);
    setResourcesOpen(false);
    setSolutionsOpen(true);
  };

  const handleSolutionsMouseLeave = () => {
    solutionsTimeoutRef.current = setTimeout(() => {
      setSolutionsOpen(false);
    }, 180);
  };

  // Safe hover debounce for Resources dropdown
  const handleResourcesMouseEnter = () => {
    if (resourcesTimeoutRef.current) {
      clearTimeout(resourcesTimeoutRef.current);
      resourcesTimeoutRef.current = null;
    }
    setProductsOpen(false);
    setSolutionsOpen(false);
    setResourcesOpen(true);
  };

  const handleResourcesMouseLeave = () => {
    resourcesTimeoutRef.current = setTimeout(() => {
      setResourcesOpen(false);
    }, 180);
  };

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isMobileMenuOpen
          ? "bg-white"
          : isScrolled
          ? "bg-[#f7f7f5]/90 backdrop-blur-md shadow-[0_1px_3px_rgba(0,0,0,0.03)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex items-center justify-between h-16">
          {/* Left: Brand Logo & Desktop Nav Links grouped on the left */}
          <div className="flex items-center gap-6 lg:gap-8">
            <Link href="/" className="flex items-center gap-2 group cursor-pointer shrink-0">
              <Image
                src="/images/Yedii.svg"
                alt="Yedii Logo"
                width={26}
                height={26}
                className="h-6.5 w-6.5 object-contain transition-transform group-hover:scale-105"
                priority
              />
              <span className="font-bold text-[19px] tracking-tight text-[#111827] group-hover:text-black">
                Yedii
              </span>
            </Link>

            {/* Nav Links on the left */}
            <nav className="hidden md:flex items-center gap-1 lg:gap-2">
              {/* Product Trigger */}
            <div
              className="relative"
              onMouseEnter={handleProductMouseEnter}
              onMouseLeave={handleProductMouseLeave}
            >
              <button
                type="button"
                className={`px-3.5 py-1.5 text-sm font-medium rounded-[8px] transition-all cursor-pointer ${
                  productsOpen
                    ? "bg-[#F3F4F6] text-[#111827]"
                    : "text-[#4B5563] hover:text-[#111827] hover:bg-[#F9FAFB]"
                }`}
                onClick={() => setProductsOpen((prev) => !prev)}
                aria-expanded={productsOpen}
                aria-haspopup="true"
              >
                Product
              </button>

              {/* Exact 640px Mega Menu Dropdown */}
              {productsOpen && (
                <ProductMegaMenu
                  isOpen={productsOpen}
                  onClose={() => setProductsOpen(false)}
                  onMouseEnter={handleProductMouseEnter}
                  onMouseLeave={handleProductMouseLeave}
                />
              )}
            </div>

            {/* Resources with Dropdown */}
            <div
              className="relative"
              onMouseEnter={handleResourcesMouseEnter}
              onMouseLeave={handleResourcesMouseLeave}
            >
              <button
                type="button"
                className={`px-3.5 py-1.5 text-sm font-medium rounded-[8px] transition-all cursor-pointer ${
                  resourcesOpen
                    ? "bg-[#F3F4F6] text-[#111827]"
                    : "text-[#4B5563] hover:text-[#111827] hover:bg-[#F9FAFB]"
                }`}
                onClick={() => setResourcesOpen((prev) => !prev)}
                aria-expanded={resourcesOpen}
                aria-haspopup="true"
              >
                Resources
              </button>

              {resourcesOpen && (
                <div
                  onMouseEnter={handleResourcesMouseEnter}
                  onMouseLeave={handleResourcesMouseLeave}
                  className="absolute top-full left-0 pt-2.5 w-[300px] animate-in fade-in slide-in-from-top-1 duration-150"
                >
                  <div className="rounded-none p-2.5 bg-white border border-[#E5E7EB] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.12),0_4px_12px_rgba(0,0,0,0.04)] space-y-1">
                    <Link
                      href="/docs/product"
                      onClick={() => setResourcesOpen(false)}
                      className="group flex items-start gap-2.5 px-3 py-2 rounded-[10px] hover:bg-[#F9FAFB] transition-colors"
                    >
                      <div className="w-7 h-7 bg-[#F4F5F7] border border-[#E5E7EB] text-[#141C2E] flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#141C2E] transition-colors">
                        <BookOpen className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-[#111827] group-hover:text-black">
                          Documentation
                        </div>
                        <div className="text-[11.5px] text-[#6B7280]">
                          Platform guides and SDK setup
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/docs/developer/api-reference"
                      onClick={() => setResourcesOpen(false)}
                      className="group flex items-start gap-2.5 px-3 py-2 rounded-[10px] hover:bg-[#F9FAFB] transition-colors"
                    >
                      <div className="w-7 h-7 bg-[#F4F5F7] border border-[#E5E7EB] text-[#141C2E] flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#141C2E] transition-colors">
                        <FileCode className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-[#111827] group-hover:text-black">
                          API Reference
                        </div>
                        <div className="text-[11.5px] text-[#6B7280]">
                          REST, WebSocket & MCP endpoints
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/blog"
                      onClick={() => setResourcesOpen(false)}
                      className="group flex items-start gap-2.5 px-3 py-2 rounded-[10px] hover:bg-[#F9FAFB] transition-colors"
                    >
                      <div className="w-7 h-7 bg-[#F4F5F7] border border-[#E5E7EB] text-[#141C2E] flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#141C2E] transition-colors">
                        <FileText className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-[#111827] group-hover:text-black">
                          Blog
                        </div>
                        <div className="text-[11.5px] text-[#6B7280]">
                          Latest updates, AI research & articles
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/help-center"
                      onClick={() => setResourcesOpen(false)}
                      className="group flex items-start gap-2.5 px-3 py-2 rounded-[10px] hover:bg-[#F9FAFB] transition-colors"
                    >
                      <div className="w-7 h-7 bg-[#F4F5F7] border border-[#E5E7EB] text-[#141C2E] flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#141C2E] transition-colors">
                        <LifeBuoy className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-[#111827] group-hover:text-black">
                          Help Center
                        </div>
                        <div className="text-[11.5px] text-[#6B7280]">
                          Customer support & FAQ knowledge
                        </div>
                      </div>
                    </Link>

                    <Link
                      href="/changelog"
                      onClick={() => setResourcesOpen(false)}
                      className="group flex items-start gap-2.5 px-3 py-2 rounded-[10px] hover:bg-[#F9FAFB] transition-colors"
                    >
                      <div className="w-7 h-7 bg-[#F4F5F7] border border-[#E5E7EB] text-[#141C2E] flex items-center justify-center shrink-0 mt-0.5 group-hover:border-[#141C2E] transition-colors">
                        <History className="w-3.5 h-3.5" />
                      </div>
                      <div>
                        <div className="text-[13px] font-semibold text-[#111827] group-hover:text-black">
                          Changelog
                        </div>
                        <div className="text-[11.5px] text-[#6B7280]">
                          New features and release notes
                        </div>
                      </div>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/pricing"
              className="px-3.5 py-1.5 text-sm font-medium text-[#4B5563] hover:text-[#111827] rounded-[8px] transition-colors"
            >
              Pricing
            </Link>

            {/* Solutions Mega Menu Trigger (Replaces Customers) */}
            <div
              className="relative"
              onMouseEnter={handleSolutionsMouseEnter}
              onMouseLeave={handleSolutionsMouseLeave}
            >
              <button
                type="button"
                className={`px-3.5 py-1.5 text-sm font-medium rounded-[8px] transition-all cursor-pointer ${
                  solutionsOpen
                    ? "bg-[#F3F4F6] text-[#111827]"
                    : "text-[#4B5563] hover:text-[#111827] hover:bg-[#F9FAFB]"
                }`}
                onClick={() => setSolutionsOpen((prev) => !prev)}
                aria-expanded={solutionsOpen}
                aria-haspopup="true"
              >
                Solutions
              </button>

              {/* Exact 880px 3-Column Solutions Mega Menu */}
              {solutionsOpen && (
                <SolutionsMegaMenu
                  isOpen={solutionsOpen}
                  onClose={() => setSolutionsOpen(false)}
                  onMouseEnter={handleSolutionsMouseEnter}
                  onMouseLeave={handleSolutionsMouseLeave}
                />
              )}
            </div>
          </nav>
        </div>

          {/* Right: Log In & Sign Up Button */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="https://app.yedii.com/signin"
              className="px-3.5 py-1.5 text-sm font-medium text-[#374151] hover:text-[#111827] transition-colors"
            >
              Log in
            </Link>
            <Link
              href="https://app.yedii.com/signup"
              className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#111827] hover:bg-black rounded-[8px] transition-colors shadow-2xs"
            >
              Start for free
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* MOBILE DRAWER: Monochrome SaaS Accordions + Smooth Motion */}
      {/* ======================================================== */}
      <div
        className={`md:hidden grid transition-all duration-300 ease-out ${
          isMobileMenuOpen
            ? "grid-rows-[1fr] opacity-100"
            : "grid-rows-[0fr] opacity-0 pointer-events-none"
        }`}
      >
        <div className="overflow-hidden">
          <div className="border-b border-[#E5E7EB] bg-white/98 backdrop-blur-xl px-4 pt-2 pb-5 space-y-1 max-h-[calc(100vh-64px)] overflow-y-auto">
            {/* 1. Product Accordion */}
            <div className="border-b border-[#F3F4F6] pb-1">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === "product" ? null : "product"))
                }
                aria-expanded={mobileSection === "product"}
                className="w-full flex items-center justify-between px-2 py-3 text-[15px] font-semibold text-[#141C2E] cursor-pointer"
              >
                <span>Product</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#6B7280] transition-transform duration-200 ${
                    mobileSection === "product" ? "rotate-180 text-[#141C2E]" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-all duration-250 ease-out ${
                  mobileSection === "product"
                    ? "grid-rows-[1fr] opacity-100 pb-2"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden space-y-1">
                  {MOBILE_PRODUCT_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center justify-between px-2.5 py-2 hover:bg-[#F9FAFB] active:bg-[#F3F4F6] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 bg-[#F4F5F7] border border-[#E5E7EB] text-[#141C2E] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-semibold text-[#141C2E] truncate">
                              {item.title}
                            </div>
                            <div className="text-[11.5px] text-[#6B7280] truncate">
                              {item.desc}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 2. Resources Accordion */}
            <div className="border-b border-[#F3F4F6] pb-1">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === "resources" ? null : "resources"))
                }
                aria-expanded={mobileSection === "resources"}
                className="w-full flex items-center justify-between px-2 py-3 text-[15px] font-semibold text-[#141C2E] cursor-pointer"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#6B7280] transition-transform duration-200 ${
                    mobileSection === "resources" ? "rotate-180 text-[#141C2E]" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-all duration-250 ease-out ${
                  mobileSection === "resources"
                    ? "grid-rows-[1fr] opacity-100 pb-2"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden space-y-1">
                  {MOBILE_RESOURCES_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center justify-between px-2.5 py-2 hover:bg-[#F9FAFB] active:bg-[#F3F4F6] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 bg-[#F4F5F7] border border-[#E5E7EB] text-[#141C2E] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-semibold text-[#141C2E] truncate">
                              {item.title}
                            </div>
                            <div className="text-[11.5px] text-[#6B7280] truncate">
                              {item.desc}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3. Pricing Direct Link */}
            <div className="border-b border-[#F3F4F6] pb-1">
              <Link
                href="/pricing"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full flex items-center justify-between px-2 py-3 text-[15px] font-semibold text-[#141C2E] hover:bg-[#F9FAFB] transition-colors"
              >
                <span>Pricing</span>
                <ArrowRight className="w-4 h-4 text-[#6B7280]" />
              </Link>
            </div>

            {/* 4. Solutions Accordion */}
            <div className="border-b border-[#F3F4F6] pb-1">
              <button
                type="button"
                onClick={() =>
                  setMobileSection((prev) => (prev === "solutions" ? null : "solutions"))
                }
                aria-expanded={mobileSection === "solutions"}
                className="w-full flex items-center justify-between px-2 py-3 text-[15px] font-semibold text-[#141C2E] cursor-pointer"
              >
                <span>Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#6B7280] transition-transform duration-200 ${
                    mobileSection === "solutions" ? "rotate-180 text-[#141C2E]" : ""
                  }`}
                />
              </button>

              <div
                className={`grid transition-all duration-250 ease-out ${
                  mobileSection === "solutions"
                    ? "grid-rows-[1fr] opacity-100 pb-2"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden space-y-1">
                  {MOBILE_SOLUTIONS_ITEMS.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center justify-between px-2.5 py-2 hover:bg-[#F9FAFB] active:bg-[#F3F4F6] transition-colors"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-8 h-8 bg-[#F4F5F7] border border-[#E5E7EB] text-[#141C2E] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-[13.5px] font-semibold text-[#141C2E] truncate">
                              {item.title}
                            </div>
                            <div className="text-[11.5px] text-[#6B7280] truncate">
                              {item.desc}
                            </div>
                          </div>
                        </div>
                        <ArrowRight className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="pt-3 flex flex-col gap-2">
              <Link
                href="https://app.yedii.com/signin"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-sm font-medium text-[#141C2E] bg-[#F4F5F7] border border-[#E5E7EB] hover:bg-[#EAEAEC] transition-colors"
              >
                Log in
              </Link>
              <Link
                href="https://app.yedii.com/signup"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full text-center py-2.5 text-sm font-semibold text-white bg-[#141C2E] hover:bg-black transition-colors"
              >
                Start for free
              </Link>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
