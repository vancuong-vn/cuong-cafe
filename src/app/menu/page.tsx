"use client";

import React, { useState } from "react";
import { Plus, SlidersHorizontal, X } from "lucide-react";
import { MENU_ITEMS, DrinkCategory, MenuItem, formatVND } from "@/data/catalog";
import { useCart } from "@/context/CartContext";

const CATEGORIES: ("Tất cả" | DrinkCategory)[] = [
  "Tất cả",
  "Cà phê Việt",
  "Cold Brew",
  "Matcha & Trà",
  "Bánh ngọt",
];

const SIZES = [
  { label: "Size S", delta: -4000 },
  { label: "Size M", delta: 0 },
  { label: "Size L", delta: 6000 },
];

const SUGARS = ["100% đường", "70% đường", "50% đường", "Không đường"];
const ICES = ["Đá bình thường", "Ít đá", "Đá riêng"];

export default function MenuPage() {
  const { addItem } = useCart();
  const [selectedCategory, setSelectedCategory] = useState<"Tất cả" | DrinkCategory>("Tất cả");
  const [customizing, setCustomizing] = useState<MenuItem | null>(null);
  const [sizeIdx, setSizeIdx] = useState(1); // Size M default
  const [sugar, setSugar] = useState(SUGARS[0]);
  const [ice, setIce] = useState(ICES[0]);

  const filteredItems =
    selectedCategory === "Tất cả"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === selectedCategory);

  const openCustomize = (item: MenuItem) => {
    setCustomizing(item);
    setSizeIdx(1);
    setSugar(SUGARS[0]);
    setIce(ICES[0]);
  };

  const handleConfirmCustomize = () => {
    if (!customizing) return;
    const size = SIZES[sizeIdx];
    const finalPrice = customizing.price + size.delta;
    const optionsText = `${size.label} · ${sugar} · ${ice}`;
    addItem({
      key: `${customizing.id}-${optionsText}`,
      id: customizing.id,
      name: customizing.name,
      price: finalPrice,
      image: customizing.image,
      options: optionsText,
      type: "drink",
    });
    setCustomizing(null);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Menu đồ uống &amp; bánh
        </h1>
        <p className="mt-3 text-base text-muted sm:text-lg">
          Pha mới từng ly khi nhận đơn. Bạn có thể bấm chọn tùy chỉnh size, lượng đường và mức đá đúng gu trước khi thêm vào giỏ.
        </p>
      </div>

      {/* Category Filter */}
      <div className="mt-8 flex flex-wrap gap-2.5" role="tablist" aria-label="Lọc danh mục menu">
        {CATEGORIES.map((category) => {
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

      {/* Menu Grid */}
      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="pop-card flex flex-col overflow-hidden rounded-3xl bg-paper"
          >
            <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-ink bg-surface">
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover"
              />
              <span className="absolute right-3 top-3 rounded-full border-2 border-ink bg-paper px-3 py-1 text-xs font-bold text-ink">
                {item.category}
              </span>
              {item.badge && (
                <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-matcha px-3 py-1 text-xs font-extrabold text-ink">
                  {item.badge}
                </span>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5">
              <h2 className="font-display text-xl font-extrabold text-ink">{item.name}</h2>
              <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">
                {item.description}
              </p>

              <div className="mt-5 flex items-center justify-between gap-3 pt-2">
                <span className="font-display text-xl font-extrabold text-tangerine-dark">
                  {formatVND(item.price)}
                </span>

                {item.customizable ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openCustomize(item)}
                      className="pop-btn flex items-center gap-1.5 rounded-full bg-surface px-3.5 py-2 text-xs font-extrabold text-ink hover:bg-matcha cursor-pointer"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                      Chọn gu
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        addItem({
                          key: `${item.id}-Size M · 100% đường · Đá bình thường`,
                          id: item.id,
                          name: item.name,
                          price: item.price,
                          image: item.image,
                          options: "Size M · 100% đường · Đá bình thường",
                          type: "drink",
                        })
                      }
                      className="pop-btn flex items-center gap-1 rounded-full bg-tangerine px-3.5 py-2 text-xs font-extrabold text-paper cursor-pointer"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      Thêm
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      addItem({
                        key: item.id,
                        id: item.id,
                        name: item.name,
                        price: item.price,
                        image: item.image,
                        type: "drink",
                      })
                    }
                    className="pop-btn flex items-center gap-1.5 rounded-full bg-tangerine px-4 py-2 text-xs font-extrabold text-paper cursor-pointer"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    Thêm vào giỏ
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Customize Drink Modal */}
      {customizing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label={`Tùy chỉnh ${customizing.name}`}
        >
          <div className="fixed inset-0" onClick={() => setCustomizing(null)} aria-hidden="true" />
          <div className="relative z-10 w-full max-w-md rounded-3xl border-2 border-ink bg-paper p-6 shadow-[6px_6px_0_#181412]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-extrabold text-ink">
                  {customizing.name}
                </h2>
                <p className="mt-1 text-sm text-muted">Chọn size, đường và đá đúng gu của bạn</p>
              </div>
              <button
                type="button"
                onClick={() => setCustomizing(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border-2 border-ink bg-surface hover:bg-matcha cursor-pointer"
                aria-label="Đóng"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <p className="mb-2 text-xs font-extrabold text-ink">Kích cỡ ly</p>
                <div className="grid grid-cols-3 gap-2">
                  {SIZES.map((s, idx) => (
                    <button
                      key={s.label}
                      type="button"
                      onClick={() => setSizeIdx(idx)}
                      className={`rounded-xl border-2 border-ink py-2.5 text-xs font-bold cursor-pointer ${
                        sizeIdx === idx
                          ? "bg-matcha text-ink shadow-[2px_2px_0_#181412]"
                          : "bg-surface text-ink/80 hover:bg-paper"
                      }`}
                    >
                      <div>{s.label}</div>
                      <div className="mt-0.5 text-[11px] font-semibold text-muted">
                        {s.delta === 0
                          ? "Chuẩn"
                          : s.delta > 0
                          ? `+${formatVND(s.delta)}`
                          : formatVND(s.delta)}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-extrabold text-ink">Mức đường</p>
                <div className="grid grid-cols-2 gap-2">
                  {SUGARS.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setSugar(opt)}
                      className={`rounded-xl border-2 border-ink py-2 text-xs font-bold cursor-pointer ${
                        sugar === opt
                          ? "bg-matcha text-ink shadow-[2px_2px_0_#181412]"
                          : "bg-surface text-ink/80 hover:bg-paper"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-extrabold text-ink">Mức đá</p>
                <div className="grid grid-cols-3 gap-2">
                  {ICES.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setIce(opt)}
                      className={`rounded-xl border-2 border-ink py-2 text-xs font-bold cursor-pointer ${
                        ice === opt
                          ? "bg-matcha text-ink shadow-[2px_2px_0_#181412]"
                          : "bg-surface text-ink/80 hover:bg-paper"
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleConfirmCustomize}
              className="pop-btn mt-6 w-full rounded-full bg-tangerine py-3.5 text-sm font-extrabold text-paper cursor-pointer"
            >
              Thêm vào giỏ ({formatVND(customizing.price + SIZES[sizeIdx].delta)})
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
