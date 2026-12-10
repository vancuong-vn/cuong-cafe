"use client";

import React, { useState } from "react";
import { ShoppingBag } from "lucide-react";
import { SHOP_PRODUCTS, ShopCategory, ShopProduct, formatVND } from "@/data/catalog";
import { useCart } from "@/context/CartContext";

const SHOP_CATEGORIES: ("Tất cả" | ShopCategory)[] = [
  "Tất cả",
  "Cà phê hạt",
  "Cold Brew đóng chai",
  "Combo tiết kiệm",
];

function ShopProductCard({ product }: { product: ShopProduct }) {
  const { addItem } = useCart();
  const [variantIdx, setVariantIdx] = useState(0);
  const [grindIdx, setGrindIdx] = useState(0);

  const activeVariant = product.variants[variantIdx];
  const finalPrice = product.price + activeVariant.priceDelta;
  const activeGrind = product.grindOptions ? product.grindOptions[grindIdx] : undefined;

  const handleAdd = () => {
    const options = activeGrind
      ? `${activeVariant.label} · ${activeGrind}`
      : activeVariant.label;
    addItem({
      key: `${product.id}-${options}`,
      id: product.id,
      name: product.name,
      price: finalPrice,
      image: product.image,
      options,
      type: "shop",
    });
  };

  return (
    <article className="pop-card flex flex-col overflow-hidden rounded-3xl bg-paper">
      <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-ink bg-surface">
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-cover"
        />
        {product.badge && (
          <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-matcha px-3 py-1 text-xs font-extrabold text-ink">
            {product.badge}
          </span>
        )}
        {product.roastLevel && (
          <span className="absolute right-3 top-3 rounded-full border-2 border-ink bg-roast px-3 py-1 text-xs font-bold text-paper">
            {product.roastLevel}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="font-display text-xl font-extrabold leading-snug text-ink">
          {product.name}
        </h2>
        <p className="mt-1 text-xs font-bold text-tangerine-dark">
          Hương vị: {product.tastingNotes}
        </p>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {product.description}
        </p>

        <div className="mt-4 space-y-3 border-t-2 border-dashed border-ink/20 pt-4">
          <div>
            <p className="mb-1.5 text-xs font-bold text-ink">Chọn quy cách</p>
            <div className="flex flex-wrap gap-1.5">
              {product.variants.map((v, idx) => (
                <button
                  key={v.label}
                  type="button"
                  onClick={() => setVariantIdx(idx)}
                  className={`rounded-lg border-2 border-ink px-3 py-1.5 text-xs font-bold cursor-pointer ${
                    variantIdx === idx
                      ? "bg-matcha text-ink"
                      : "bg-surface text-ink/80 hover:bg-paper"
                  }`}
                >
                  {v.label}
                </button>
              ))}
            </div>
          </div>

          {product.grindOptions && (
            <div>
              <p className="mb-1.5 text-xs font-bold text-ink">Độ xay (miễn phí)</p>
              <div className="flex flex-wrap gap-1.5">
                {product.grindOptions.map((g, idx) => (
                  <button
                    key={g}
                    type="button"
                    onClick={() => setGrindIdx(idx)}
                    className={`rounded-lg border-2 border-ink px-2.5 py-1 text-xs font-bold cursor-pointer ${
                      grindIdx === idx
                        ? "bg-ink text-paper"
                        : "bg-paper text-ink/80 hover:bg-surface"
                    }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 flex items-center justify-between pt-2">
          <span className="font-display text-2xl font-extrabold text-tangerine-dark">
            {formatVND(finalPrice)}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            className="pop-btn flex items-center gap-2 rounded-full bg-tangerine px-5 py-2.5 text-xs font-extrabold text-paper cursor-pointer"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            Thêm vào giỏ
          </button>
        </div>
      </div>
    </article>
  );
}

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<"Tất cả" | ShopCategory>("Tất cả");

  const filtered =
    selectedCategory === "Tất cả"
      ? SHOP_PRODUCTS
      : SHOP_PRODUCTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Cửa hàng hạt &amp; Cold Brew
        </h1>
        <p className="mt-3 text-base text-muted sm:text-lg">
          Cà phê rang mẻ nhỏ mỗi tuần, đóng gói van 1 chiều giữ hương trọn vẹn. Giao nhanh 2 giờ nội thành TP.HCM và ship toàn quốc 2–3 ngày.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Lọc danh mục cửa hàng">
        {SHOP_CATEGORIES.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full border-2 border-ink px-5 py-2 text-sm font-bold transition-colors cursor-pointer ${
                active
                  ? "bg-tangerine text-paper shadow-[3px_3px_0_#181412]"
                  : "bg-surface text-ink hover:bg-matcha"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((product) => (
          <ShopProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
