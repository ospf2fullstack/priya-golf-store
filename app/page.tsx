import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { ValueStrip } from "@/components/ValueStrip";

export default function Home() {
  return (
    <main id="main">
      <div id="top" />
      <Hero />
      <ValueStrip />
      <ProductGrid />
    </main>
  );
}
