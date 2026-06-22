"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X, LayoutGrid } from "lucide-react";
import {
  STATIC_PROJECTS,
  type StaticProjectCompany,
} from "@/data/project-static";

function useBodyScrollLock(isLocked: boolean) {
  useEffect(() => {
    if (!isLocked) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isLocked]);
}

function getInitials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 3)
    .toUpperCase();
}

function LogoTile({
  company,
  onClick,
  compact = false,
}: {
  company: StaticProjectCompany;
  onClick: () => void;
  compact?: boolean;
}) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ y: -4, scale: 1.01 }}
      whileTap={{ scale: 0.985 }}
      className={`group relative w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.12)] transition-all hover:border-primary/40 ${compact ? "h-24 sm:h-32" : "aspect-square"}`}
      aria-label={`Open details for ${company.companyName}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-emerald-400/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="absolute inset-0 ring-1 ring-inset ring-slate-200/80 transition-colors group-hover:ring-primary/30" />

      <div className="relative flex h-full items-center justify-center p-3 sm:p-4">
        {!imageFailed ? (
          // fix the logo image height and width to prevent layout shift, and use object-contain to maintain aspect ratio
          <img
            src={company.logoSrc}
            alt={company.companyName}
            className="max-h-[76%] max-w-[88%] object-contain transition-transform duration-300 group-hover:scale-105"
            loading="lazy"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center rounded-xl bg-slate-100 px-4 text-center">
            <span className="text-lg font-bold tracking-wider text-slate-800 sm:text-xl">
              {getInitials(company.companyName)}
            </span>
          </div>
        )}
      </div>
    </motion.button>
  );
}

function DialogShell({
  title,
  onClose,
  children,
  className = "",
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[999] flex items-start justify-center overflow-y-auto bg-black/70 px-3 py-3 backdrop-blur-md sm:items-center sm:px-4 sm:py-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 18, scale: 0.98 }}
        transition={{ type: "spring", stiffness: 220, damping: 22 }}
        className={`relative my-auto w-full max-w-[calc(100vw-1.5rem)] ${className}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-background/80 text-foreground/80 backdrop-blur-md transition hover:bg-background hover:text-foreground sm:right-4 sm:top-4"
          aria-label={`Close ${title}`}
        >
          <X className="h-4 w-4" />
        </button>

        {children}
      </motion.div>
    </motion.div>
  );
}

export default function StaticProjects() {
  const previewProjects = useMemo(() => STATIC_PROJECTS.slice(0, 12), []);
  const [isAllOpen, setIsAllOpen] = useState(false);
  const [selectedCompanyId, setSelectedCompanyId] = useState<string | null>(
    null,
  );

  const selectedCompany = useMemo(
    () =>
      STATIC_PROJECTS.find((company) => company.id === selectedCompanyId) ??
      null,
    [selectedCompanyId],
  );

  const isAnyDialogOpen = isAllOpen || Boolean(selectedCompany);
  useBodyScrollLock(isAnyDialogOpen);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;

      if (selectedCompany) {
        setSelectedCompanyId(null);
        return;
      }

      if (isAllOpen) {
        setIsAllOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isAllOpen, selectedCompany]);

  return (
    <section className="relative py-12 sm:py-20 lg:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-10 max-w-3xl space-y-4 sm:mb-12 sm:space-y-6">
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl md:text-5xl">
            AI-Augmented Responsive{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-emerald-300">
              Prototypes
            </span>
          </h2>

          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            A collection of static and semi-static business websites delivered
            using structured content planning, responsive frontend
            implementation, and AI-assisted development workflows under my
            current company.
          </p>
        </div>

        {/* Square grid preview */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4 2xl:grid-cols-6">
          {previewProjects.map((company) => (
            <LogoTile
              key={company.id}
              company={company}
              onClick={() => setSelectedCompanyId(company.id)}
            />
          ))}
        </div>

        {/* View all button */}
        <div className="mt-10 flex justify-center">
          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setIsAllOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-background/60 px-6 py-3 text-sm font-semibold text-foreground shadow-sm backdrop-blur-md transition hover:border-primary/40 hover:bg-background"
          >
            <LayoutGrid className="h-4 w-4" />
            View all
          </motion.button>
        </div>
      </div>

      {/* Modal: all logos */}
      <AnimatePresence>
        {isAllOpen && (
          <DialogShell
            title="All company logos"
            onClose={() => setIsAllOpen(false)}
            className="max-w-7xl"
          >
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-background/95 shadow-[0_30px_80px_rgba(0,0,0,0.35)] sm:rounded-3xl">
              <div className="flex flex-col items-start gap-4 border-b border-white/5 px-4 py-5 sm:flex-row sm:justify-between sm:px-5 md:px-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-primary/80">
                    Company collection
                  </p>
                  <h3 className="mt-1 text-xl font-bold text-foreground sm:text-2xl">
                    All Responsive Project Logos
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Click any logo to open its website list.
                  </p>
                </div>

                <div className="rounded-full border border-primary/15 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
                  {STATIC_PROJECTS.length} companies
                </div>
              </div>

              <div className="max-h-[75vh] overflow-y-auto px-4 py-5 sm:px-5 sm:py-6 md:px-6">
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
                  {STATIC_PROJECTS.map((company) => (
                    <LogoTile
                      key={company.id}
                      company={company}
                      onClick={() => setSelectedCompanyId(company.id)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </DialogShell>
        )}
      </AnimatePresence>

      {/* Nested popup: company details */}
      <AnimatePresence>
        {selectedCompany && (
          <DialogShell
            title={selectedCompany.companyName}
            onClose={() => setSelectedCompanyId(null)}
            className="max-w-3xl"
          >
            <div className="flex max-h-[88vh] w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-background/95 shadow-[0_30px_80px_rgba(0,0,0,0.45)] sm:rounded-3xl">
              <div className="relative shrink-0 border-b border-white/5 px-4 py-7 sm:px-5 sm:py-10 md:px-6 md:py-12">
                <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-emerald-400/10" />
                <div className="relative flex flex-col gap-5 md:flex-row md:items-center">
                  <div className="relative h-24 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white md:w-56">
                    <LogoTile
                      company={selectedCompany}
                      onClick={() => {}}
                      compact
                    />
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs uppercase tracking-[0.3em] text-primary/80">
                      Selected company
                    </p>
                    <h3 className="break-words text-2xl font-bold text-foreground md:text-3xl">
                      {selectedCompany.companyName}
                    </h3>
                    <p className="max-w-xl text-sm text-muted-foreground md:text-base">
                      A collection of business websites delivered under the same
                      brand.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto custom-scroll px-4 py-5 sm:px-5 sm:py-6 md:px-6">
                <div className="mb-4 flex items-center gap-2 text-sm font-medium text-foreground">
                  <ArrowUpRight className="h-4 w-4 text-primary" />
                  Website links
                </div>

                <div className="grid gap-3">
                  {selectedCompany.websites.map((site) => (
                    <a
                      key={`${selectedCompany.id}-${site.label}`}
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-white/10 bg-background/40 px-3 py-4 transition hover:border-primary/30 hover:bg-primary/5 sm:px-4"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold text-foreground group-hover:text-primary transition-colors">
                          {site.label}
                        </p>
                        <p className="mt-1 break-all text-xs text-muted-foreground sm:truncate">
                          {site.url}
                        </p>
                      </div>

                      <span className="ml-4 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 bg-background/70 text-primary transition group-hover:border-primary/30">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </DialogShell>
        )}
      </AnimatePresence>
    </section>
  );
}
