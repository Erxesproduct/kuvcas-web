import { Suspense } from "react";
import type { Metadata } from "next";
import { CatalogBrowser } from "@/components/CatalogBrowser";

export const metadata: Metadata = {
  title: "Catalog — All Drops & Streetwear | KUVCAS",
  description:
    "Explore KUVCAS hoodies, graphic tees, cargo pants, puffer outerwear, beanies, and silver accessories.",
};

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="container" style={{ padding: "56px 24px", color: "var(--silver)" }}>
          Loading KUVCAS archive...
        </div>
      }
    >
      <CatalogBrowser />
    </Suspense>
  );
}
