export type Advantage = {
  id: string;
  title: string;
  description: string;
  highlighted?: boolean;
};

export const advantages: Advantage[] = [
  {
    id: "delivery",
    title: "Fast & Secure Delivery",
    description:
      "Your precious pieces arrive swiftly and safely with fully insured, tracked shipping.",
  },
  {
    id: "packaging",
    title: "Gift Ready Packaging",
    description:
      "Every order arrives in our recycled cardboard box, wrapped with recycled paper and tied with natural twine, ready for gifting.",
  },
  {
    id: "payment",
    title: "Secure Payment",
    description:
      "Every transaction is protected, giving you peace of mind from checkout to delivery.",
    highlighted: true,
  },
  {
    id: "returns",
    title: "Returns Policy",
    description:
      "If your jewellery is faulty upon arrival, we will arrange and cover the return shipping cost.",
  },
];