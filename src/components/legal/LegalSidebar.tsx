"use client";

import React from "react";
import Link from "next/link";
import { Shield, FileText, ChevronRight, Scale, Lock, Cpu } from "lucide-react";
import { ALL_LEGAL_DOCUMENTS, LEGAL_CATEGORIES, LegalDocumentItem } from "@/data/legal";

interface LegalSidebarProps {
  currentSlug?: string;
  className?: string;
}

export function LegalSidebar({ currentSlug, className = "" }: LegalSidebarProps) {

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "ESSENTIAL":
        return <FileText className="w-3.5 h-3.5 text-zinc-400" />;
      case "AI_DATA":
        return <Cpu className="w-3.5 h-3.5 text-zinc-400" />;
      case "ENTERPRISE":
        return <Lock className="w-3.5 h-3.5 text-zinc-400" />;
      default:
        return <Scale className="w-3.5 h-3.5 text-zinc-400" />;
    }
  };

  return (
    <aside
      className={`w-full lg:w-72 shrink-0 flex flex-col space-y-6 lg:pr-6 ${className}`}
    >
      {/* Categories & Navigation */}
      <div className="space-y-6">
        {LEGAL_CATEGORIES.map((cat) => {
          const categoryDocs = ALL_LEGAL_DOCUMENTS.filter((d) => d.category === cat.id);
          if (categoryDocs.length === 0) return null;

          return (
            <div key={cat.id} className="space-y-1.5">
              <div className="flex items-center gap-1.5 px-3 text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                {getCategoryIcon(cat.id)}
                <span>{cat.title}</span>
              </div>

              <ul className="space-y-0.5">
                {categoryDocs.map((doc) => {
                  const isActive = currentSlug === doc.slug;
                  return (
                    <li key={doc.slug}>
                      <Link
                        href={`/legal/${doc.slug}`}
                        className={`group flex items-center justify-between px-3 py-1.5 text-xs rounded-md transition-all ${
                          isActive
                            ? "bg-zinc-900 text-white font-medium shadow-xs"
                            : "text-zinc-600 hover:text-black hover:bg-zinc-100"
                        }`}
                      >
                        <span className="truncate">{doc.title}</span>
                        {isActive && (
                          <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0" />
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </div>
    </aside>
  );
}

