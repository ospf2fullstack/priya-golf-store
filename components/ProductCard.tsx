"use client";

import Image from "next/image";
import { useCart } from "@/components/CartProvider";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart();

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-navy/8 bg-white shadow-[0_8px_24px_rgba(10,37,64,0.04)]">
      <div className="relative aspect-square bg-[#FAF7F2]">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="object-contain"
        />
        {product.badge ? (
          <span className="absolute left-3 top-3 rounded-full bg-navy px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-cream uppercase">
            {product.badge}
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-center gap-1.5" aria-label={`${product.name} colors`}>
          {product.colors.map((color) => (
            <span
              key={color.name}
              title={color.name}
              className="h-3.5 w-3.5 rounded-full border border-navy/15"
              style={{ backgroundColor: color.hex }}
            />
          ))}
        </div>
        <div>
          <h3 className="min-h-[3rem] font-sans text-base font-semibold text-navy">{product.name}</h3>
          <p className="mt-1 text-sm text-muted">{product.category}</p>
          <p className="mt-2 text-base font-semibold text-navy">{formatPrice(product.price)}</p>
        </div>
        <button
          type="button"
          onClick={() => addItem(product.name)}
          className="mt-auto inline-flex h-10 items-center justify-center gap-2 rounded-md bg-pink text-xs font-semibold tracking-[0.14em] text-white uppercase transition hover:bg-[#d01758]"
        >
          Add to Cart
        </button>
      </div>
    </article>
  );
}
