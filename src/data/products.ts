export type Capability = {
  title: string;
  text: string;
};

export const cafeProduct = {
  name: "Luba Café",
  summary: "The flagship product of LUBA Software Solution — café ordering, manual payment recording, and operational reporting.",
  lede: "Luba Café is the flagship product of LUBA Software Solution, the software engineering division of Luba Technologies Group. It is for a café that wants its own system: orders, a record of money the café has already received, and reports that match the day.",
  facts: [
    "Each café is its own build.",
    "Each café has its own database.",
    "Card payments are not part of the product.",
  ],
  delivery: [
    "A separate build for that café",
    "A separate database for that café",
    "Orders and payments that stay with that café",
    "No card payment processing",
  ],
  capabilities: [
    {
      title: "Orders",
      text: "Menu items, quantities, notes, and indoor or outdoor service. An order keeps the price that applied when it was placed.",
    },
    {
      title: "Open work",
      text: "Unpaid orders stay visible until someone records a payment. Serving the order does not close the balance.",
    },
    {
      title: "Payments the café verifies",
      text: "Cash, or a bank transfer the café has already checked. The product stores that record. It does not charge a card and it does not clear a payment network.",
    },
    {
      title: "Reporting",
      text: "Orders, amounts collected, and unpaid balances, with cash kept apart from verified transfers.",
    },
    {
      title: "People on the order",
      text: "A waiter or operator can be named on an order. Where a build uses accounts, signing in is separate from simply being written on a ticket.",
    },
  ] satisfies Capability[],
} as const;
