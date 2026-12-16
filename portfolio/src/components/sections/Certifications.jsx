import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Eye, Award } from "lucide-react";
import { portfolioService } from "../../services/portfolioService";
import SectionHeader from "../ui/SectionHeader";
import Badge from "../ui/Badge";
import Button from "../ui/Button";
import CertificateModal from "../ui/CertificateModal";

function Certifications() {
  const certifications = portfolioService.getCertifications();
  const [selectedCert, setSelectedCert] = useState(null);

  const imageBacked = certifications.filter((c) => Boolean(c.image));
  const credentialOnly = certifications.filter((c) => !c.image);

  return (
    <section id="certifications" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <div className="border-b border-hairline pb-8">
        <SectionHeader
          eyebrow="Credentials"
          title="Courses & Certifications"
          subtitle="Verified coursework, technical assessments, and industry credentials across cloud computing, data analysis, AI fundamentals, and algorithms."
        />
      </div>

      {/* Unified Editorial Container */}
      <div
        className="theme-surface-transition mt-8 divide-y divide-hairline rounded-2xl border border-hairline backdrop-blur-md"
        style={{ backgroundColor: "var(--surface-panel)" }}
      >
        {/* Visual Verified Certificate Cards (Symmetrical 2x3 Grid) */}
        <motion.div
          initial={{ opacity: 1, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.02 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="grid md:grid-cols-2"
        >
          {imageBacked.map((cert, idx) => (
            <article
              key={cert.id}
              className={`group flex flex-col justify-between border-hairline p-6 sm:p-8 ${
                idx >= 2 ? "border-t" : ""
              } ${idx % 2 === 1 ? "md:border-l" : ""} ${idx === 1 ? "border-t md:border-t-0" : ""}`}
            >
              <div>
                {/* Full Uncropped Certificate Thumbnail (Click to open lightbox) */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  aria-label={`Preview full ${cert.title} certificate from ${cert.provider}`}
                  className="relative block aspect-[16/11] w-full overflow-hidden rounded-xl border border-hairline bg-elevated/70 p-2 transition-colors hover:border-accent cursor-pointer"
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} certificate issued by ${cert.provider}`}
                    loading="lazy"
                    width={cert.imageWidth}
                    height={cert.imageHeight}
                    className="h-full w-full object-contain object-center transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </button>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent">
                    {cert.provider}
                  </p>
                  {cert.recognition && (
                    <Badge tone={cert.recognition.tone || "accent"} mono>
                      {cert.recognition.label}
                    </Badge>
                  )}
                </div>

                <h3 className="mt-2 font-display text-xl font-semibold text-ink sm:text-2xl">
                  {cert.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {cert.description}
                </p>

                {/* Data-Driven Credential Breakdown (Scores, Credits, Duration, Issue Date) */}
                {cert.details && cert.details.length > 0 && (
                  <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 border-y border-hairline py-3.5 text-xs">
                    {cert.details.map((item) => (
                      <div key={item.label}>
                        <dt className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                          {item.label}
                        </dt>
                        <dd className="mt-0.5 font-medium text-ink">{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <p className="mt-3 font-mono text-[11px] text-accent">
                  {cert.skills.join(" · ")}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-hairline pt-5">
                <Button
                  type="button"
                  variant="primary"
                  size="sm"
                  onClick={() => setSelectedCert(cert)}
                >
                  <Eye size={14} />
                  <span>Preview</span>
                </Button>

                {cert.verification && (
                  <Button
                    as="a"
                    href={cert.verification}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="secondary"
                    size="sm"
                    aria-label={`Verify ${cert.title} certificate on ${cert.provider}`}
                  >
                    <span>Verify</span>
                    <ArrowUpRight size={14} />
                  </Button>
                )}

                {cert.pdfUrl && (
                  <Button
                    as="a"
                    href={cert.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="ghost"
                    size="sm"
                    aria-label={`Open PDF copy of ${cert.title} certificate`}
                  >
                    <span>PDF</span>
                    <ArrowUpRight size={14} />
                  </Button>
                )}
              </div>
            </article>
          ))}
        </motion.div>

        {/* Compact Additional Verified Credentials & Labs Ledger */}
        {credentialOnly.length > 0 && (
          <div className="divide-y divide-hairline">
            {credentialOnly.map((cert) => (
              <div
                key={cert.id}
                className="flex flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <Award size={14} className="shrink-0 text-accent" aria-hidden="true" />
                    <h3 className="font-display text-base font-semibold text-ink sm:text-lg">
                      {cert.title}
                    </h3>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent">
                      {cert.provider}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-ink-muted">
                    {cert.meta ? `${cert.meta} · ` : ""}
                    {cert.description}
                  </p>
                </div>

                {cert.pdfUrl && (
                  <div className="shrink-0">
                    <Button
                      as="a"
                      href={cert.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      variant="ghost"
                      size="sm"
                      aria-label={`View PDF for ${cert.title}`}
                    >
                      <span>View PDF</span>
                      <ArrowUpRight size={13} />
                    </Button>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <CertificateModal
        certificate={selectedCert}
        onClose={() => setSelectedCert(null)}
      />
    </section>
  );
}

export default Certifications;
