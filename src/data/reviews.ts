export type Review = {
  id: string;
  name: string;
  text: string;
  rating: number;
};

export const reviews: Review[] = [
  {
    id: "review-1",
    name: "Etsy Customer",
    text:
      "Beautiful craftsmanship and even better in person. The piece feels unique and carefully made.",
    rating: 5,
  },
  {
    id: "review-2",
    name: "Etsy Customer",
    text:
      "The packaging was lovely and the jewellery arrived quickly. It made a perfect gift.",
    rating: 5,
  },
  {
    id: "review-3",
    name: "Etsy Customer",
    text:
      "Excellent communication and a stunning handmade piece. I would definitely order again.",
    rating: 5,
  },
];