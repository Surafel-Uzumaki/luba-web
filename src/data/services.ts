export type Service = {
  id: string;
  title: string;
  summary: string;
  detail: string;
  division: string;
  divisionKey: string;
  comingSoon: boolean;
};

export type CyberPillar = {
  id: string;
  label: string;       // short uppercase label e.g. "ASSESS"
  title: string;
  description: string;
};

export type Division = {
  key: string;
  name: string;
  tagline: string;
  ctaLabel: string;
  services: Service[];
  courses?: string[];
  cyberPillars?: CyberPillar[]; // only LUBA Cyber Solution
  cyberStats?: { value: string; label: string }[];
};

// ── LUBA Learn ─────────────────────────────────────────────────────────────
const lubaLearnServices: Service[] = [
  {
    id: "luba-learn",
    title: "LUBA Learn",
    summary: "Practical, virtual courses for youth, teens, and university students.",
    detail:
      "LUBA Learn is the education division of Luba Technologies Group. We deliver structured virtual courses targeting learners aged 15 and above, university students, and working professionals who want real, employable skills.",
    division: "LUBA Learn",
    divisionKey: "luba-learn",
    comingSoon: true,
  },
];

// ── LUBA Software Solution ──────────────────────────────────────────────────
const softwareServices: Service[] = [
  {
    id: "ordering",
    title: "Ordering for the Floor",
    summary: "Counter entry, signed-in staff entry, or both.",
    detail:
      "Orders can be taken by a dedicated operator, by signed-in staff, or by both, depending on the venue. An order can be prepared and still unpaid — time does not force-close a ticket.",
    division: "LUBA Software Solution",
    divisionKey: "luba-software",
    comingSoon: true,
  },
];

// ── LUBA Cyber Solution ─────────────────────────────────────────────────────
const cyberSecServices: Service[] = [
  {
    id: "cybersecurity",
    title: "Cybersecurity Services",
    summary: "Penetration testing and security assessment for your systems.",
    detail:
      "LUBA Cyber Solution conducts professional penetration tests across web applications, networks, and infrastructure. We identify vulnerabilities before attackers do and deliver a structured findings report with clear, prioritized remediation steps tailored to your environment.",
    division: "LUBA Cyber Solution",
    divisionKey: "luba-cyber",
    comingSoon: true,
  },
];

// ── LUBA Media ──────────────────────────────────────────────────────────────
const mediaServices: Service[] = [
  {
    id: "graphic-design",
    title: "Graphic Design & Branding",
    summary: "Visual identity and design work built to last.",
    detail:
      "LUBA Media creates complete brand kits, logo systems, marketing collateral, and UI visual assets. Every design communicates clearly and holds up across every medium — digital, print, and product.",
    division: "LUBA Media",
    divisionKey: "luba-media",
    comingSoon: true,
  },
  {
    id: "social-media",
    title: "Social Media Management",
    summary: "Consistent brand presence across your platforms, end to end.",
    detail:
      "LUBA Media plans, produces, and publishes content across your social channels, manages community engagement, and tracks performance. The goal is a coherent brand voice that grows your audience without demanding your time.",
    division: "LUBA Media",
    divisionKey: "luba-media",
    comingSoon: true,
  },
];

// Flat list for backward compatibility — all 5 services
export const services: Service[] = [
  ...lubaLearnServices,
  ...softwareServices,
  ...cyberSecServices,
  ...mediaServices,
];

export const divisions: Division[] = [
  {
    key: "luba-learn",
    name: "LUBA Learn",
    tagline: "A practical tech and creative academy for youth (15+), university students, and working professionals.",
    ctaLabel: "Register for a Course",
    services: lubaLearnServices,
    courses: [
      "Cybersecurity",
      "Full-Stack Development",
      "Graphic Design",
      "Video Editing",
      "Digital Marketing",
      "Python Programming",
      "UI/UX with Figma",
      "Mobile App Development",
      "Linux & Networking Fundamentals",
    ],
  },
  {
    key: "luba-software",
    name: "LUBA Software Solution",
    tagline: "Single-tenant enterprise software — dedicated PostgreSQL databases, white-label floor ordering systems, and the flagship Luba Café POS.",
    ctaLabel: "Get In Touch",
    services: softwareServices,
  },
  {
    key: "luba-cyber",
    name: "LUBA Cyber Solution",
    tagline: "We find the gaps in your systems before attackers do — and hand you a clear plan to close them.",
    ctaLabel: "Request a Security Consultation",
    services: cyberSecServices,
    cyberStats: [
      { value: "100%", label: "Client-Confidential Findings" },
      { value: "72h",  label: "Report Delivery Target" },
      { value: "Zero", label: "Data Shared With Third Parties" },
      { value: "Full", label: "Remediation Roadmap Included" },
    ],
    cyberPillars: [
      {
        id: "pentest",
        label: "ATTACK",
        title: "Penetration Testing",
        description:
          "We simulate real-world attacks against your web applications, internal networks, and APIs. Every test is scoped with you, executed manually by our team, and delivered as a structured findings report with a severity-ranked remediation list.",
      },
      {
        id: "assessment",
        label: "ASSESS",
        title: "Vulnerability Assessment",
        description:
          "A deep audit of your systems, databases, and infrastructure to surface misconfigurations, unpatched exposures, and hidden attack surfaces — before a threat actor maps them first.",
      },
      {
        id: "report",
        label: "REPORT",
        title: "Security Findings Report",
        description:
          "Every engagement closes with a written, evidence-backed findings document: vulnerability details, proof-of-concept notes, risk ratings, and a prioritised remediation roadmap your team can action immediately.",
      },
      {
        id: "retest",
        label: "VERIFY",
        title: "Remediation Retest",
        description:
          "After your team applies fixes, we retest the confirmed findings to verify closure. No assumption of safety — only confirmed evidence that the vulnerability no longer exists in your environment.",
      },
    ],
  },
  {
    key: "luba-media",
    name: "LUBA Media",
    tagline: "Brand identity systems, graphic design, video production, and social media management — end to end.",
    ctaLabel: "Start a Project",
    services: mediaServices,
  },
];
