import type { JSX } from "react";
import type { Product, ProductArt as ArtKind } from "@/lib/products";

function poloFill(product: Product) {
  return product.colors[0]?.hex ?? "#0A2540";
}

function PoloArt({ product }: { product: Product }) {
  const body = poloFill(product);
  const trim = product.colors[1]?.hex ?? "#E91E63";

  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="240" fill="#F3EEE6" />
      <circle cx="196" cy="42" r="54" fill="#E91E63" opacity="0.12" />
      <circle cx="36" cy="198" r="48" fill="#00BCD4" opacity="0.12" />
      <path
        d="M78 58h84l22 28-18 10v86H74V96L56 86l22-28Z"
        fill={body}
      />
      <path d="M96 58c4 16 14 24 24 24s20-8 24-24" fill="#FAF7F2" />
      <path d="M78 58h18l8 18H86L78 58Zm66 0h18l8 18h-18l-8-18Z" fill={trim} />
      <rect x="112" y="108" width="16" height="16" rx="3" fill={trim} />
      <circle cx="120" cy="116" r="3.2" fill="#FAF7F2" />
    </svg>
  );
}

function VisorArt({ product }: { product: Product }) {
  const body = poloFill(product);
  const trim = product.colors[1]?.hex ?? "#E91E63";

  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="240" fill="#F3EEE6" />
      <circle cx="48" cy="48" r="40" fill="#FFC107" opacity="0.18" />
      <ellipse cx="120" cy="128" rx="78" ry="28" fill={body} />
      <path d="M52 118c18-42 118-42 136 0-20 10-116 10-136 0Z" fill={body} />
      <path d="M70 112c16-22 84-22 100 0" fill="none" stroke={trim} strokeWidth="6" />
      <circle cx="120" cy="96" r="8" fill={trim} />
      <circle cx="120" cy="96" r="3" fill="#FAF7F2" />
    </svg>
  );
}

function HatArt({ product }: { product: Product }) {
  const body = poloFill(product);
  const trim = product.colors[1]?.hex ?? "#0A2540";

  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="240" fill="#F3EEE6" />
      <circle cx="190" cy="190" r="46" fill="#E91E63" opacity="0.12" />
      <ellipse cx="120" cy="150" rx="82" ry="22" fill={trim} />
      <path d="M62 142c8-52 108-52 116 0-18 16-98 16-116 0Z" fill={body} />
      <path d="M86 118c10-18 58-18 68 0" fill="none" stroke={trim} strokeWidth="5" />
      <circle cx="120" cy="108" r="7" fill="#E91E63" />
    </svg>
  );
}

function BagArt({ product }: { product: Product }) {
  const body = poloFill(product);
  const trim = product.colors[1]?.hex ?? "#E91E63";

  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="240" fill="#F3EEE6" />
      <circle cx="40" cy="40" r="36" fill="#00BCD4" opacity="0.14" />
      <path d="M92 46h18l6 28h-30l6-28Z" fill="#C9B8A0" />
      <path d="M124 42h16l8 32h-28l4-32Z" fill="#8D9A78" />
      <path d="M150 50h14l10 26h-28l4-26Z" fill="#E91E63" />
      <path d="M78 78h92l14 118H64L78 78Z" fill={body} />
      <path d="M86 96h76v18H86V96Z" fill={trim} />
      <circle cx="124" cy="105" r="6" fill="#FAF7F2" />
      <path d="M96 196h56" stroke="#FAF7F2" strokeWidth="4" opacity="0.5" />
      <text
        x="120"
        y="168"
        textAnchor="middle"
        fill="#FAF7F2"
        fontSize="13"
        fontFamily="sans-serif"
        letterSpacing="1.5"
      >
        52&quot;
      </text>
    </svg>
  );
}

function SkortArt({ product }: { product: Product }) {
  const body = poloFill(product);
  const accent = product.colors[1]?.hex ?? "#E91E63";

  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="240" fill="#F3EEE6" />
      <path d="M78 62h84l18 28-16 10 10 78H66l10-78-16-10 18-28Z" fill={body} />
      <path d="M78 62h84v16H78V62Z" fill={accent} />
      <circle cx="104" cy="118" r="5" fill={accent} opacity="0.85" />
      <circle cx="132" cy="132" r="4" fill="#FAF7F2" opacity="0.7" />
      <circle cx="116" cy="150" r="5" fill={accent} opacity="0.7" />
      <circle cx="148" cy="146" r="3.5" fill="#FAF7F2" opacity="0.65" />
    </svg>
  );
}

function JacketArt({ product }: { product: Product }) {
  const body = poloFill(product);
  const trim = product.colors[1]?.hex ?? "#0A2540";

  return (
    <svg viewBox="0 0 240 240" className="h-full w-full" aria-hidden="true">
      <rect width="240" height="240" fill="#F3EEE6" />
      <circle cx="200" cy="36" r="40" fill="#FFC107" opacity="0.16" />
      <path d="M76 62h88l24 30-18 12v86H70v-86L52 92l24-30Z" fill={body} />
      <path d="M118 62h8v128h-8V62Z" fill={trim} />
      <path d="M96 62c6 18 16 26 24 26s18-8 24-26" fill="#FAF7F2" />
      <circle cx="122" cy="128" r="4" fill="#FAF7F2" />
    </svg>
  );
}

const artMap: Record<ArtKind, (props: { product: Product }) => JSX.Element> = {
  polo: PoloArt,
  visor: VisorArt,
  hat: HatArt,
  bag: BagArt,
  skort: SkortArt,
  jacket: JacketArt,
};

export function ProductArt({ product }: { product: Product }) {
  const Art = artMap[product.art];
  return (
    <div
      className="aspect-[4/5] overflow-hidden bg-[#F3EEE6]"
      role="img"
      aria-label={`${product.name} illustrated in Petite Pelican colors`}
    >
      <Art product={product} />
    </div>
  );
}
