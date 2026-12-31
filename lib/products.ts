export type ProductArt = "polo" | "visor" | "hat" | "bag" | "skort" | "jacket";

export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  art: ProductArt;
  colors: { name: string; hex: string }[];
  badge?: string;
};

export const products: Product[] = [
  {
    id: "performance-polo-navy",
    name: "Performance Polo",
    price: 62,
    category: "Apparel",
    art: "polo",
    badge: "Bestseller",
    colors: [
      { name: "Navy", hex: "#0A2540" },
      { name: "Hot Pink", hex: "#E91E63" },
      { name: "Cream", hex: "#FAF7F2" },
    ],
  },
  {
    id: "fairway-polo-teal",
    name: "Fairway Polo",
    price: 58,
    category: "Apparel",
    art: "polo",
    colors: [
      { name: "Teal", hex: "#00BCD4" },
      { name: "White", hex: "#FFFFFF" },
      { name: "Navy", hex: "#0A2540" },
    ],
  },
  {
    id: "tour-visor",
    name: "Tour Visor",
    price: 28,
    category: "Hats",
    art: "visor",
    colors: [
      { name: "Navy", hex: "#0A2540" },
      { name: "Hot Pink", hex: "#E91E63" },
      { name: "Cream", hex: "#F4EDE3" },
    ],
  },
  {
    id: "lotus-bucket-hat",
    name: "Lotus Bucket Hat",
    price: 32,
    category: "Hats",
    art: "hat",
    colors: [
      { name: "Cream", hex: "#FAF7F2" },
      { name: "Navy", hex: "#0A2540" },
      { name: "Teal", hex: "#00BCD4" },
    ],
  },
  {
    id: "junior-carry-bag",
    name: 'Junior Carry Bag · 52"',
    price: 78,
    category: "Bags",
    art: "bag",
    badge: "52-inch clubs",
    colors: [
      { name: "Navy", hex: "#0A2540" },
      { name: "Hot Pink", hex: "#E91E63" },
    ],
  },
  {
    id: "lotus-stand-bag",
    name: 'Lotus Stand Bag · 52"',
    price: 85,
    category: "Bags",
    art: "bag",
    colors: [
      { name: "Teal", hex: "#00BCD4" },
      { name: "Navy", hex: "#0A2540" },
      { name: "Cream", hex: "#FAF7F2" },
    ],
  },
  {
    id: "swing-skort",
    name: "Swing Skort",
    price: 48,
    category: "Apparel",
    art: "skort",
    colors: [
      { name: "Navy Floral", hex: "#0A2540" },
      { name: "Pink Floral", hex: "#E91E63" },
    ],
  },
  {
    id: "sunshine-zip-jacket",
    name: "Sunshine Zip Jacket",
    price: 72,
    category: "Apparel",
    art: "jacket",
    colors: [
      { name: "Hot Pink", hex: "#E91E63" },
      { name: "Navy", hex: "#0A2540" },
      { name: "Teal", hex: "#00BCD4" },
    ],
  },
];

export function formatPrice(price: number) {
  return `$${price.toFixed(2)}`;
}
