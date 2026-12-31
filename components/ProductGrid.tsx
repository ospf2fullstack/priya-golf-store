import { ProductCard } from "@/components/ProductCard";
import { products } from "@/lib/products";

export function ProductGrid() {
  return (
    <section id="new-arrivals" className="mx-auto max-w-6xl px-4 py-14 lg:px-6">
      <div className="mb-8 flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[0.24em] text-pink uppercase">
            Shop bestsellers
          </p>
          <h2 className="mt-2 font-serif text-3xl text-navy sm:text-4xl">
            Built for junior rounds
          </h2>
        </div>
        <a
          href="#apparel"
          className="hidden text-sm font-semibold tracking-[0.12em] text-pink uppercase sm:inline"
        >
          View all →
        </a>
      </div>
      <div
        id="apparel"
        className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      <div id="accessories" className="sr-only">
        Hats, visors, and bags
      </div>
      <div id="golf-essentials" className="sr-only">
        Golf essentials
      </div>
      <div id="gift-cards" className="sr-only">
        Gift cards
      </div>
    </section>
  );
}
