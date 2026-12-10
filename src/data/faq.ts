export type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

export const faqItems: FAQItem[] = [
  {
    id: "materials",
    question: "What materials do you use?",
    answer:
      "Each piece is handcrafted using carefully selected metals and materials. Exact details will be added once the final product information is confirmed.",
  },
  {
    id: "custom-orders",
    question: "Do you accept custom orders?",
    answer:
      "Yes. Custom commissions can be discussed directly before placing an order.",
  },
  {
    id: "shipping",
    question: "How long does shipping take?",
    answer:
      "Shipping times depend on the destination and whether the piece is ready to ship or made to order.",
  },
  {
    id: "care",
    question: "How should I care for my jewellery?",
    answer:
      "Store each piece separately, avoid harsh chemicals and moisture, and clean it gently with a soft cloth.",
  },
];