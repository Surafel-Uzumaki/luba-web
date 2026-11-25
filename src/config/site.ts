import { paths } from "@/config/routePaths";

export const site = {
  name: "Luba Technologies Group",
  shortName: "Luba",
  productName: "Luba Café",
  url: "https://lubatechnologies.com",
  domainLabel: "lubatechnologies.com",
  email: "lubatechnologies@gmail.com",
  phones: ["+251 930 181 328", "+251 941 225 055"] as const,
  phoneDisplay: "+251 930 181 328  |  +251 941 225 055",
  phoneTel: ["tel:+251930181328", "tel:+251941225055"] as const,
  instagram: "https://instagram.com/luba_technologies",
  instagramHandle: "@luba_technologies",
  statement: "Luba Technologies Group unites education, cybersecurity, software engineering, and creative media under one standard of deterministic, client-owned execution.",
} as const;

export const navItems = [
  { label: "Home", to: paths.home },
  { label: "About", to: paths.about },
  { label: "Services", to: paths.services },
  { label: "Products", to: paths.products },
  { label: "Projects", to: paths.projects },
  { label: "Contact", to: paths.contact },
] as const;
