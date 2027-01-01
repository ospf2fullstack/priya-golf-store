export type Product = {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  alt: string;
  colors: { name: string; hex: string }[];
  badge?: string;
};

export const products: Product[] = [
  {
    id: "performance-polo-navy",
    name: "Performance Polo",
    price: 62,
    category: "Apparel",
    image: "/images/polo-navy.jpg",
    alt: "Navy junior performance polo with hot pink collar, sleeve cuffs, and side panels",
    badge: "Bestseller",
    colors: [
      { name: "Navy", hex: "#0A2540" },
      { name: "Hot Pink", hex: "#E91E63" },
    ],
  },
  {
    id: "bayou-bloom-sleeveless-polo",
    name: "Bayou Bloom Sleeveless Polo",
    price: 58,
    category: "Apparel",
    image: "/images/polo-print.jpg",
    alt: "Sleeveless Bayou Bloom polo with magnolia, lotus, and fleur-de-lis print and a navy collar",
    colors: [
      { name: "Magnolia Pink", hex: "#E8A0B5" },
      { name: "Bayou Teal", hex: "#5B8A8A" },
      { name: "Navy", hex: "#0A2540" },
    ],
  },
  {
    id: "performance-visor",
    name: "Performance Visor",
    price: 28,
    category: "Hats",
    image: "/images/visor.jpg",
    alt: "Navy performance visor with a white P monogram, golf ball, and pink lotus",
    colors: [
      { name: "Navy", hex: "#0A2540" },
      { name: "Hot Pink", hex: "#E91E63" },
    ],
  },
  {
    id: "pelican-bucket-hat",
    name: "Pelican Bucket Hat",
    price: 32,
    category: "Hats",
    image: "/images/bucket-hat.jpg",
    alt: "Cream Pelican bucket hat printed with pelicans, magnolias, and fleur-de-lis, with a teal band",
    colors: [
      { name: "Cream", hex: "#FAF7F2" },
      { name: "Teal", hex: "#00BCD4" },
      { name: "Navy", hex: "#0A2540" },
    ],
  },
  {
    id: "junior-stand-bag-navy",
    name: 'Junior Stand Bag 52"',
    price: 78,
    category: "Bags",
    image: "/images/bag-navy.jpg",
    alt: "Navy junior stand bag with pink trim, dual straps, and a white P monogram",
    badge: "52-inch clubs",
    colors: [
      { name: "Navy", hex: "#0A2540" },
      { name: "Hot Pink", hex: "#E91E63" },
    ],
  },
  {
    id: "bayou-bloom-junior-stand-bag",
    name: 'Bayou Bloom Junior Stand Bag 52"',
    price: 85,
    category: "Bags",
    image: "/images/bag-print.jpg",
    alt: "Bayou Bloom junior stand bag with magnolia and lotus print, navy trim, and junior clubs",
    colors: [
      { name: "Magnolia Pink", hex: "#E8A0B5" },
      { name: "Navy", hex: "#0A2540" },
      { name: "Cream", hex: "#FAF7F2" },
    ],
  },
  {
    id: "magnolia-skort",
    name: "Magnolia Skort",
    price: 48,
    category: "Apparel",
    image: "/images/skort.jpg",
    alt: "Navy Magnolia skort with pink and white magnolia blossoms and a solid navy waistband",
    colors: [
      { name: "Navy Floral", hex: "#0A2540" },
      { name: "Magnolia Pink", hex: "#E8A0B5" },
    ],
  },
  {
    id: "sunshine-full-zip-jacket",
    name: "Sunshine Full-Zip Jacket",
    price: 72,
    category: "Apparel",
    image: "/images/zip-jacket.jpg",
    alt: "Hot pink Sunshine full-zip jacket with navy zipper, zip pockets, and a P monogram",
    colors: [
      { name: "Hot Pink", hex: "#E91E63" },
      { name: "Navy", hex: "#0A2540" },
    ],
  },
];

export function formatPrice(price: number) {
  return `$${price.toFixed(2)}`;
}
