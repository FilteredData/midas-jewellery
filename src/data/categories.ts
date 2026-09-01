export type Category = {
  id: string;
  name: string;
  image: string;
  href: string;
  featured?: boolean;
};

export const categories: Category[] = [
  {
    id: "rings",
    name: "Rings",
    image: "/images/categories/rings.jpg",
    href: "/collections/rings",
    featured: true,
  },
  {
    id: "necklaces",
    name: "Necklaces",
    image: "/images/categories/necklaces.jpg",
    href: "/collections/necklaces",
  },
  {
    id: "bracelets",
    name: "Bracelets",
    image: "/images/categories/bracelets.jpg",
    href: "/collections/bracelets",
  },
  {
    id: "earrings",
    name: "Earrings",
    image: "/images/categories/earrings.jpg",
    href: "/collections/earrings",
  },
];