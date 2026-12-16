import { useState } from "react";
import { Mail, Copy, Check, MapPin, Phone, ArrowUpRight, Send } from "lucide-react";
import { portfolioService } from "../../services/portfolioService";
import { getBrandIcon } from "../../utils/iconMap";
import PanelCard from "../ui/PanelCard";
import Button from "../ui/Button";

function Contact() {
  const profile = portfolioService.getProfile();
  const mailtoHref = portfolioService.getMailtoHref();
  const socialLinks = portfolioService.getSocialLinks();
  const [copiedField, setCopiedField] = useState(null);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [formNotice, setFormNotice] = useState(null);

  const handleFormSubmit = (event) => {
    event.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedMsg = formState.message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMsg) {
      setFormNotice("Please fill in your name, email, and message before sending.");
      return;
    }
    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMsg}`
    );
    setFormNotice("Opening your default mail client to send this message directly.");
    window.location.href = `mailto:${profile.contact.email}?subject=${subject}&body=${body}`;
  };

  const handleCopy = async (field, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback noop
    }
  };

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
      <PanelCard variant="contrast" className="p-7 sm:p-10 lg:p-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-on-contrast-muted">
              Contact
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-on-contrast sm:text-4xl lg:text-5xl">
              {profile.contact.headline}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-on-contrast-muted sm:text-lg">
              {profile.contact.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                as="a"
                href={mailtoHref}
                variant="secondary"
                size="lg"
                aria-label={`Send email to ${profile.fullName}`}
              >
                <Mail size={16} />
                <span>Say Hello</span>
              </Button>

              <Button
                as="a"
                href={`tel:${profile.contact.phone}`}
                variant="contrastOutline"
                size="lg"
                aria-label={`Call ${profile.contact.phone}`}
              >
                <Phone size={16} />
                <span>Call {profile.contact.phone}</span>
              </Button>

              <Button
                type="button"
                variant="contrastOutline"
                size="lg"
                onClick={() => handleCopy("email", profile.contact.email)}
                aria-label="Copy email address to clipboard"
              >
                {copiedField === "email" ? <Check size={16} /> : <Copy size={16} />}
                <span>{copiedField === "email" ? "Email Copied" : "Copy Email"}</span>
              </Button>
            </div>

            {/* Direct Email Composer Form (Static Mailto Handoff) */}
            <form
              onSubmit={handleFormSubmit}
              aria-label="Send a direct message"
              className="mt-8 space-y-3 rounded-2xl border border-on-contrast/20 bg-on-contrast/5 p-4 sm:p-5"
            >
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="sr-only">
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    placeholder="Your name"
                    value={formState.name}
                    onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                    className="w-full rounded-xl border border-on-contrast/25 bg-transparent px-3.5 py-2.5 text-sm text-on-contrast placeholder:text-on-contrast-muted/70 focus:border-on-contrast focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="sr-only">
                    Your email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formState.email}
                    onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                    className="w-full rounded-xl border border-on-contrast/25 bg-transparent px-3.5 py-2.5 text-sm text-on-contrast placeholder:text-on-contrast-muted/70 focus:border-on-contrast focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label htmlFor="contact-message" className="sr-only">
                  Project or collaboration message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  required
                  placeholder="Share a brief note about your project, internship role, or collaboration idea..."
                  value={formState.message}
                  onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                  className="w-full resize-y rounded-xl border border-on-contrast/25 bg-transparent px-3.5 py-2.5 text-sm text-on-contrast placeholder:text-on-contrast-muted/70 focus:border-on-contrast focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Button type="submit" variant="secondary" size="sm">
                  <Send size={14} />
                  <span>Send Message</span>
                </Button>
                {formNotice && (
                  <p role="status" className="text-xs text-on-contrast-muted">
                    {formNotice}
                  </p>
                )}
              </div>
            </form>
          </div>

          <div className="space-y-5 border-t border-on-contrast/20 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-on-contrast-muted">
                Direct Email
              </p>
              <a
                href={mailtoHref}
                className="mt-1 inline-block break-all text-lg font-medium text-on-contrast hover:opacity-80 transition-opacity sm:text-xl"
              >
                {profile.contact.email}
              </a>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-on-contrast-muted">
                Phone
              </p>
              <div className="mt-1 flex items-center gap-2.5">
                <a
                  href={`tel:${profile.contact.phone}`}
                  className="text-lg font-medium text-on-contrast hover:opacity-80 transition-opacity"
                >
                  {profile.contact.phone}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("phone", profile.contact.phone)}
                  aria-label="Copy phone number"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-on-contrast/25 text-on-contrast hover:bg-on-contrast/10 cursor-pointer"
                >
                  {copiedField === "phone" ? <Check size={13} /> : <Copy size={13} />}
                </button>
              </div>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-on-contrast-muted">
                Location
              </p>
              <p className="mt-1 inline-flex items-center gap-2 text-base font-medium text-on-contrast-muted">
                <MapPin size={16} aria-hidden="true" />
                <span>{profile.location}</span>
              </p>
            </div>

            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-on-contrast-muted">
                Connect
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {socialLinks
                  .filter((social) => social.url && social.id !== "email")
                  .map((social) => {
                    const Icon = getBrandIcon(social.iconKey);
                    return (
                      <a
                        key={social.id}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Visit ${social.name}`}
                        className="inline-flex items-center gap-2 rounded-xl border border-on-contrast/25 px-3.5 py-2 text-xs font-medium text-on-contrast hover:bg-on-contrast/10 transition-colors"
                      >
                        <Icon className="text-sm" />
                        <span>{social.name}</span>
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>
      </PanelCard>
    </section>
  );
}

export default Contact;
