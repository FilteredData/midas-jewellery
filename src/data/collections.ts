export type CollectionProduct = {
  id: string;
  name: string;
  image: string;
  href: string;
};

export type Collection = {
  slug: string;
  title: string;
  description: string;
  products: CollectionProduct[];
};

function createProducts(
  prefix: string,
  label: string,
  count: number
): CollectionProduct[] {
  return Array.from({ length: count }, (_, index) => {
    const number = index + 1;

    const isPngEarring =
      prefix === "Earring" &&
      (number === 17 || number === 18);

    const extension = isPngEarring ? "png" : "jpg";

    return {
      id: `${prefix.toLowerCase()}-${number}`,
      name: `${label} ${number}`,
      image: `/images/products/${prefix}${number}.${extension}`,
      href: "#",
    };
  });
}

export const collections: Record<string, Collection> = {
  rings: {
    slug: "rings",
    title: "Rings",
    description:
      "Explore handcrafted rings shaped with character, texture and individuality.",
    products: createProducts("Ring", "Ring", 30),
  },

  earrings: {
    slug: "earrings",
    title: "Earrings",
    description:
      "Discover handmade earrings ranging from subtle everyday forms to expressive statement pieces.",
    products: createProducts("Earring", "Earrings", 24),
  },

  necklaces: {
    slug: "necklaces",
    title: "Necklaces",
    description:
      "Explore handcrafted necklaces designed around organic forms, movement and timeless materials.",
    products: createProducts("Necklace", "Necklace", 10),
  },

  bracelets: {
    slug: "bracelets",
    title: "Bracelets",
    description:
      "Discover handcrafted bracelets shaped around texture, simplicity and wearable form.",
    products: createProducts("Bracelet", "Bracelet", 10),
  },
};

export const collectionSlugs = Object.keys(collections);

export function getCollection(slug: string): Collection | undefined {
  return Object.hasOwn(collections, slug) ? collections[slug] : undefined;
}