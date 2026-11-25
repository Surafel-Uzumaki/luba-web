export type ProjectKind = {
  id: string;
  index: string;
  title: string;
  summary: string;
  detail: string;
};

export const projectKinds: ProjectKind[] = [
  {
    id: "counter",
    index: "01",
    title: "Counter-led ordering",
    summary: "One operator runs the order book.",
    detail:
      "A LUBA Software Solution deployment where a cashier or manager enters the order, marks indoor or outdoor service, and later records cash or a bank transfer the venue has already verified.",
  },
  {
    id: "floor",
    index: "02",
    title: "Floor entry, confirmed payment",
    summary: "Signed-in staff submit orders. Payment is a separate act.",
    detail:
      "A LUBA Software Solution deployment where floor staff enter orders and a designated person separately confirms cash or verified bank transfer. Taking the order never marks it paid.",
  },
  {
    id: "reporting-day",
    index: "03",
    title: "A reporting day",
    summary: "See what was ordered, collected, and left open.",
    detail:
      "A LUBA Software Solution deployment where the operator reviews a full period without treating unpaid orders as revenue. Cash and verified bank transfers always stay distinct columns.",
  },
  {
    id: "separate-system",
    index: "04",
    title: "A system that stands alone",
    summary: "A branded build with its own database.",
    detail:
      "The kind of work where the delivered application is that café’s own install. It does not read another café’s orders, and it is not a window into Luba’s internal records.",
  },
];
