import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";
import Badge from "./Badge";
import Button from "./Button";

function CertificateModalContent({ certificate, onClose }) {
  const closeButtonRef = useRef(null);
  const [activePage, setActivePage] = useState("primary");

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === "function") {
        previouslyFocused.focus();
      }
    };
  }, [onClose]);

  const hasSecondaryPage = Boolean(certificate.secondaryImage);
  const showingSecondary = hasSecondaryPage && activePage === "secondary";
  const displayedSrc = showingSecondary ? certificate.secondaryImage : certificate.image;
  const displayedWidth = showingSecondary
    ? certificate.secondaryImageWidth
    : certificate.imageWidth;
  const displayedHeight = showingSecondary
    ? certificate.secondaryImageHeight
    : certificate.imageHeight;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="certificate-modal-title"
    >
      <motion.div
        className="fixed inset-0"
        style={{ backgroundColor: "var(--surface-backdrop)" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        data-lenis-prevent
        className="theme-surface-transition relative z-10 max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-hairline bg-canvas p-6 sm:p-8 shadow-2xl"
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {certificate.provider}
              </p>
              {certificate.recognition && (
                <Badge tone={certificate.recognition.tone || "accent"} mono>
                  {certificate.recognition.label}
                </Badge>
              )}
            </div>
            <h3
              id="certificate-modal-title"
              className="mt-1.5 font-display text-2xl font-semibold text-ink"
            >
              {certificate.title}
            </h3>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close certificate preview"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-hairline bg-elevated text-ink hover:border-hairline-strong hover:bg-muted transition-colors cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        {hasSecondaryPage && (
          <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Certificate pages">
            <button
              type="button"
              role="tab"
              aria-selected={!showingSecondary}
              onClick={() => setActivePage("primary")}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                !showingSecondary
                  ? "border-contrast bg-contrast text-on-contrast"
                  : "border-hairline bg-elevated text-ink-muted hover:text-ink"
              }`}
            >
              Certificate
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={showingSecondary}
              onClick={() => setActivePage("secondary")}
              className={`rounded-full border px-3.5 py-1.5 font-mono text-xs transition-colors cursor-pointer ${
                showingSecondary
                  ? "border-contrast bg-contrast text-on-contrast"
                  : "border-hairline bg-elevated text-ink-muted hover:text-ink"
              }`}
            >
              {certificate.secondaryLabel || "Score Details"}
            </button>
          </div>
        )}

        <div className="mt-5 overflow-hidden rounded-xl border border-hairline bg-elevated">
          <img
            src={displayedSrc}
            alt={
              showingSecondary
                ? `${certificate.title} assessment score sheet from ${certificate.provider}`
                : `${certificate.title} certificate from ${certificate.provider}`
            }
            width={displayedWidth}
            height={displayedHeight}
            className="w-full h-auto object-contain"
          />
        </div>

        <p className="mt-5 text-sm leading-relaxed text-ink-muted sm:text-base">
          {certificate.description}
        </p>

        {certificate.details && certificate.details.length > 0 && (
          <dl className="mt-4 grid grid-cols-2 gap-x-6 gap-y-3 rounded-xl border border-hairline bg-elevated/70 p-4 text-xs sm:grid-cols-3">
            {certificate.details.map((item) => (
              <div key={item.label}>
                <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                  {item.label}
                </dt>
                <dd className="mt-0.5 font-semibold text-ink">{item.value}</dd>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {certificate.skills.map((skill) => (
            <Badge key={skill} tone="neutral" mono>
              {skill}
            </Badge>
          ))}
        </div>

        <div className="mt-6 flex justify-end gap-3 border-t border-hairline pt-5">
          <Button type="button" variant="secondary" onClick={onClose}>
            Close
          </Button>
          {certificate.pdfUrl && (
            <Button
              as="a"
              href={certificate.pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              variant="ghost"
            >
              <span>Open PDF</span>
              <ArrowUpRight size={15} />
            </Button>
          )}
          {certificate.verification && (
            <Button
              as="a"
              href={certificate.verification}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              <span>Verify Credential</span>
              <ArrowUpRight size={15} />
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
}

function CertificateModal({ certificate, onClose }) {
  const modalTree = (
    <AnimatePresence>
      {certificate && (
        <CertificateModalContent
          key={certificate.id}
          certificate={certificate}
          onClose={onClose}
        />
      )}
    </AnimatePresence>
  );

  if (typeof document === "undefined") return modalTree;
  return createPortal(modalTree, document.body);
}

export default CertificateModal;
