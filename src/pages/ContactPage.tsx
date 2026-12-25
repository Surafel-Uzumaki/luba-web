import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useEffect, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { useSearchParams } from "react-router";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiMail,
  FiUser,
  FiMessageSquare,
  FiCheck,
  FiCopy,
  FiSend,
  FiShield,
  FiClock,
  FiCheckCircle,
  FiInfo,
  FiPhone,
  FiInstagram,
  FiLinkedin,
  FiTwitter,
  FiYoutube,
  FiFacebook,
} from "react-icons/fi";
import { FaTelegram, FaWhatsapp, FaTiktok } from "react-icons/fa";
import type { SocialLink } from "@/context/AdminContext";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useAdmin } from "@/context/AdminContext";
import { usePageMeta } from "@/hooks/usePageMeta";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name or organization.").max(80, "Use a shorter name."),
  email: z
    .string()
    .trim()
    .min(1, "Enter your email address.")
    .email("Enter a valid email address.")
    .max(120, "Use a shorter email address."),
  message: z
    .string()
    .trim()
    .min(10, "Write at least a short message explaining your venue requirements.")
    .max(2000, "Keep the message under 2000 characters."),
});

type ContactValues = z.infer<typeof contactSchema>;

const emptyValues: ContactValues = {
  name: "",
  email: "",
  message: "",
};

// Pre-fill prompts per division query param
const divisionPrefills: Record<string, string> = {
  "luba-learn":
    "I am interested in enrolling in a LUBA Learn course. Please share details about:\n- Available course tracks\n- Schedule and format\n- Fees and registration process",
  "luba-software":
    "I would like to discuss a project with LUBA Software Solution. Brief overview:\n- Type of engagement (software build / floor ordering system):\n- System or venue details:\n- Timeline and requirements:",
  "luba-cyber":
    "I would like to request a service from LUBA Cyber Solution. Brief overview:\n- Type of engagement (penetration test / security assessment / findings report):\n- System or infrastructure involved:\n- Timeline and scope:",
  "luba-media":
    "I would like to start a project with LUBA Media. Brief overview:\n- Type of service (branding / graphic design / video / social media):\n- Project scope:\n- Timeline and budget range:",
};

function formatNote(values: ContactValues): string {
  return [
    `Inquiry for Luba Technologies Group`,
    `----------------------------------------`,
    `Name / Organization: ${values.name}`,
    `Email: ${values.email}`,
    `Date Prepared: ${new Date().toLocaleDateString()}`,
    ``,
    `Message / Floor Requirements:`,
    values.message,
  ].join("\n");
}

function Field({
  id,
  label,
  error,
  icon,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  icon?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="flex items-center gap-2 text-xs font-bold text-[#0E2746] uppercase tracking-wider">
        {icon}
        <span>{label}</span>
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="text-xs font-bold text-[#0E2746]">
          * {error}
        </p>
      ) : null}
    </div>
  );
}

function ContactForm({ onReady, defaultMessage = "" }: { onReady: (values: ContactValues) => void; defaultMessage?: string }) {
  const form = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: { ...emptyValues, message: defaultMessage },
    reValidateMode: "onChange",
  });

  useEffect(() => {
    form.reset({ ...emptyValues, message: defaultMessage });
  }, [defaultMessage]); // eslint-disable-line react-hooks/exhaustive-deps

  const { errors } = form.formState;

  const fieldClass =
    "w-full rounded-xl border-2 border-[#A7B0BE] bg-white/40 px-4 py-3.5 text-sm text-[#0E2746] font-medium placeholder:text-[#A7B0BE] transition focus:border-[#0E2746] focus:ring-1 focus:ring-[#0E2746] outline-none shadow-2xs";

  return (
    <form
      className="flex flex-col gap-6 rounded-3xl border-2 border-[#0E2746] bg-white/40 p-8 sm:p-10 shadow-lg"
      noValidate
      onSubmit={form.handleSubmit((values) => onReady(values))}
    >
      <div className="border-b border-[#A7B0BE] pb-4">
        <h3 className="font-sans text-2xl font-semibold text-[#0E2746]">
          Draft An Inquiry Note
        </h3>
        <p className="text-xs text-[#0E2746]/75 mt-1 font-medium">
          Form validated locally in browser. No third-party tracking or server submission.
        </p>
      </div>

      <Field
        id="contact-name"
        label="Name or Venue"
        error={errors.name?.message}
        icon={<FiUser className="h-4 w-4 text-[#0E2746]" />}
      >
        <input
          id="contact-name"
          type="text"
          placeholder="e.g. Alex Vance or Artisan Coffee Roasters"
          autoComplete="name"
          className={fieldClass}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={errors.name ? "contact-name-error" : undefined}
          {...form.register("name")}
        />
      </Field>

      <Field
        id="contact-email"
        label="Email Address"
        error={errors.email?.message}
        icon={<FiMail className="h-4 w-4 text-[#0E2746]" />}
      >
        <input
          id="contact-email"
          type="email"
          placeholder="e.g. alex@venue.com"
          autoComplete="email"
          className={fieldClass}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={errors.email ? "contact-email-error" : undefined}
          {...form.register("email")}
        />
      </Field>

      <Field
        id="contact-message"
        label="Operational Scope & Requirements"
        error={errors.message?.message}
        icon={<FiMessageSquare className="h-4 w-4 text-[#0E2746]" />}
      >
        <textarea
          id="contact-message"
          rows={6}
          placeholder="Tell us about your inquiry — a course you want to enroll in, a software system you need built, a security assessment, or a design and media project..."
          className={fieldClass}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          {...form.register("message")}
        />
      </Field>

      <div className="pt-2">
        <Button type="submit" size="xl" className="w-full justify-center group shadow-md">
          <span>Prepare Formatted Note</span>
          <FiSend className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>
    </form>
  );
}

function ReadyNote({ note }: { note: ContactValues }) {
  const { data } = useAdmin();
  const site = data.site;
  const [copied, setCopied] = useState(false);
  const formatted = formatNote(note);

  const handleCopy = () => {
    navigator.clipboard.writeText(formatted);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const mailtoUrl = `mailto:${site.email}?subject=${encodeURIComponent(
    `Deployment Inquiry from ${note.name}`
  )}&body=${encodeURIComponent(formatted)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="mb-8 rounded-3xl border-2 border-[#0E2746] bg-white/40 p-8 shadow-xl"
      role="status"
    >
      <div className="flex items-center justify-between border-b border-[#A7B0BE] pb-4">
        <div className="flex items-center gap-2.5">
          <FiCheckCircle className="h-6 w-6 text-[#0E2746]" />
          <span className="font-sans text-xl font-bold text-[#0E2746]">
            Your Note is Formatted and Ready
          </span>
        </div>
        <span className="rounded-full border border-[#0E2746] px-3 py-0.5 text-xs font-bold text-[#0E2746]">
          Client-Side Only
        </span>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-[#0E2746]/80 font-medium">
        In accordance with our zero-tracking policy, this note has <strong>not</strong> been sent over a network. You can copy the text or launch your default email client:
      </p>

      <pre className="mt-4 max-h-60 overflow-y-auto rounded-xl border border-[#A7B0BE] bg-white/40 p-5 font-sans text-xs text-[#0E2746] whitespace-pre-wrap leading-relaxed shadow-inner">
        {formatted}
      </pre>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Button
          type="button"
          onClick={handleCopy}
          variant="secondary"
          size="lg"
        >
          {copied ? (
            <>
              <FiCheck className="h-4 w-4 text-[#0E2746]" />
              <span className="text-[#0E2746] font-bold">Copied to Clipboard!</span>
            </>
          ) : (
            <>
              <FiCopy className="h-4 w-4" />
              <span>Copy Formatted Text</span>
            </>
          )}
        </Button>

        <a
          href={mailtoUrl}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#0E2746] px-6 py-3 text-sm font-bold text-[#FFFFFF] shadow-xs hover:bg-white/40 hover:text-[#0E2746] border border-[#0E2746] transition"
        >
          <FiMail className="h-4 w-4" />
          <span>Open Email Client</span>
        </a>
      </div>
    </motion.div>
  );
}

export function ContactPage() {
  const { data } = useAdmin();
  const site = data.site;
  const copy = data.copy;
  const activeSocials = data.socials.filter((s) => s.enabled && s.url);

  const SOCIAL_ICONS: Record<SocialLink["platform"], React.ElementType> = {
    instagram: FiInstagram, telegram: FaTelegram, whatsapp: FaWhatsapp,
    tiktok: FaTiktok, linkedin: FiLinkedin, twitter: FiTwitter,
    youtube: FiYoutube, facebook: FiFacebook, other: FiMail,
  };
  const [readyNote, setReadyNote] = useState<ContactValues | null>(null);
  const [searchParams] = useSearchParams();
  const divisionParam = searchParams.get("division") ?? "";
  const defaultMessage = divisionPrefills[divisionParam] ?? "";

  usePageMeta(
    "Contact — Luba Technologies Group",
    "Reach out to Luba Technologies Group regarding LUBA Learn, LUBA Software Solution, LUBA Cyber Solution, or LUBA Media at hello@lubatechnologies.com. The form does not send email.",
  );

  return (
    <div className="w-full bg-white/40">
      {/* Header */}
      <header className="w-full border-b border-[#A7B0BE] px-4 py-10 sm:px-10 sm:py-28 lg:px-16 bg-architect-grid">
        <div className="w-full max-w-5xl">
          <SectionHeading
            as="h1"
            kicker="Direct Engagement"
            title={copy.contactTitle}
            lede={copy.contactLede}
            icon={<FiMail className="h-4 w-4" />}
          />
        </div>
      </header>

      {/* Main Grid */}
      <section className="w-full px-4 py-10 sm:px-10 sm:py-28 lg:px-16">
        {/* Division pre-selection indicator */}
        {divisionParam && divisionPrefills[divisionParam] && (
          <div className="mb-10 inline-flex items-center gap-2 rounded-full border border-[#0E2746] bg-[#0E2746] px-4 py-1.5 text-xs font-bold tracking-widest uppercase text-[#E8ECF2]">
            <span>
              {divisionParam === "luba-learn"    && "LUBA Learn — Course Registration"}
              {divisionParam === "luba-software" && "LUBA Software Solution — Service Inquiry"}
              {divisionParam === "luba-cyber"    && "LUBA Cyber Solution — Security Inquiry"}
              {divisionParam === "luba-media"    && "LUBA Media — Project Inquiry"}
            </span>
          </div>
        )}
        <div className="grid gap-10 grid-cols-1 lg:gap-16 lg:grid-cols-[1fr_1.3fr]">
          {/* Left Column: Direct Address & Security details */}
          <div className="space-y-8">
            <div className="rounded-3xl border-2 border-[#0E2746] bg-white/40 p-8 sm:p-10 shadow-md">
              <span className="kicker">Official Inquiries Address</span>
              <p className="mt-4 font-sans text-xl sm:text-3xl sm:text-4xl font-bold text-[#0E2746] break-all">
                <a
                  className="underline decoration-[#A7B0BE] hover:decoration-[#0E2746] transition"
                  href={`mailto:${site.email}`}
                >
                  {site.email}
                </a>
              </p>
              <p className="mt-5 text-base leading-relaxed text-[#0E2746]/80 font-medium">
                Direct consultation across all four divisions of Luba Technologies Group — LUBA Learn course enrollments, LUBA Software Solution builds, LUBA Cyber Solution security assessments, and LUBA Media design and content projects.
              </p>
            </div>

            <div className="rounded-2xl border border-[#A7B0BE] bg-white/40 p-8 space-y-5">
              <div className="flex items-center gap-4">
                <FiPhone className="h-6 w-6 text-[#0E2746]" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0E2746]">
                    Phone
                  </h4>
                  <div className="flex flex-wrap gap-x-3 gap-y-0.5 mt-0.5">
                    {site.phones.map((phone, i) => (
                      <a
                        key={phone}
                        href={site.phoneTel[i]}
                        className="text-xs font-bold text-[#0E2746] hover:underline transition"
                      >
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {activeSocials.map((social) => {
                const Icon = SOCIAL_ICONS[social.platform];
                return (
                  <div key={social.id} className="flex items-center gap-4 border-t border-[#A7B0BE] pt-5">
                    <Icon className="h-6 w-6 text-[#0E2746] shrink-0" />
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-[#0E2746]">
                        {social.label}
                      </h4>
                      <a
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-[#0E2746] hover:underline transition mt-0.5 block"
                      >
                        {social.handle || social.url}
                      </a>
                    </div>
                  </div>
                );
              })}

              <div className="flex items-center gap-4 border-t border-[#A7B0BE] pt-5">
                <FiClock className="h-6 w-6 text-[#0E2746]" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0E2746]">
                    Response Window
                  </h4>
                  <p className="text-xs text-[#0E2746]/75 mt-0.5 font-medium">
                    Written replies within 24 business hours.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-t border-[#A7B0BE] pt-5">
                <FiShield className="h-6 w-6 text-[#0E2746]" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0E2746]">
                    Sovereignty Guarantee
                  </h4>
                  <p className="text-xs text-[#0E2746]/75 mt-0.5 font-medium">
                    No marketing newsletters, no CRM spam, no data resale.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-t border-[#A7B0BE] pt-5">
                <FiInfo className="h-6 w-6 text-[#0E2746]" />
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#0E2746]">
                    Public Profile
                  </h4>
                  <p className="text-xs text-[#0E2746] mt-0.5 font-sans font-bold">
                    {site.url}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form and Note Output */}
          <div>
            <AnimatePresence>
              {readyNote ? <ReadyNote note={readyNote} /> : null}
            </AnimatePresence>
            <ContactForm onReady={setReadyNote} defaultMessage={defaultMessage} />
          </div>
        </div>
      </section>
    </div>
  );
}
