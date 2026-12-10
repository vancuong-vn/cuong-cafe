"use client";

import React from "react";
import { Plus } from "lucide-react";
import { MENU_ITEMS, formatVND } from "@/data/catalog";
import { useCart } from "@/context/CartContext";

export function HomeBestSellers() {
  const { addItem } = useCart();
  const featured = MENU_ITEMS.filter((item) =>
    ["cafe-sua-da", "cafe-muoi", "cold-brew-cam-sa", "matcha-espresso"].includes(item.id)
  );

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {featured.map((item) => (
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
            {item.badge && (
              <span className="absolute left-3 top-3 rounded-full border-2 border-ink bg-matcha px-3 py-1 text-xs font-extrabold text-ink">
                {item.badge}
              </span>
            )}
          </div>
          <div className="flex flex-1 flex-col p-4">
            <h3 className="font-display text-lg font-extrabold leading-snug text-ink">
              {item.name}
            </h3>
            <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted">
              {item.description}
            </p>
            <div className="mt-4 flex items-center justify-between pt-2">
              <span className="font-display text-lg font-extrabold text-tangerine-dark">
                {formatVND(item.price)}
              </span>
              <button
                type="button"
                onClick={() =>
                  addItem({
                    key: `${item.id}-M-100-binh-thuong`,
                    id: item.id,
                    name: item.name,
                    price: item.price,
                    image: item.image,
                    options: "Size M · 100% đường · Đá bình thường",
                    type: "drink",
                  })
                }
                className="pop-btn flex items-center gap-1.5 rounded-full bg-tangerine px-3.5 py-2 text-xs font-extrabold text-paper cursor-pointer"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                Thêm
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
