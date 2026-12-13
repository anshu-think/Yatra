import data from "./catalogue.json";

export type Variant = {
  sku: string;
  title: string;
  priceInr: number;
};

export type CatalogueProduct = {
  slug: string;
  title: string;
  variants: Variant[];
};

export type Collection = {
  slug: string;
  name: string;
  profileStatus: "set" | "proposed";
  story: string;
  scene: string;
  notes: string[];
  mood: string;
  line: string;
  product: CatalogueProduct;
};

export const catalogue = data as {
  currency: "INR";
  shipping: { name: string; priceInr: number; region: string };
  collections: Collection[];
};

export const collections = catalogue.collections;

export function collectionBySlug(slug: string) {
  return collections.find((item) => item.slug === slug);
}

export function productBySlug(slug: string) {
  for (const collection of collections) {
    if (collection.product.slug === slug) {
      return { collection, product: collection.product };
    }
  }
  return undefined;
}

export function allProducts() {
  return collections.map((collection) => ({
    collection,
    product: collection.product,
  }));
}
