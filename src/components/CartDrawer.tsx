"use client";

import React from "react";
import Link from "next/link";
import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { formatVND } from "@/data/catalog";

export function CartDrawer() {
  const {
    items,
    subtotal,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
    openCheckout,
  } = useCart();

  if (!isCartOpen) return null;

  const freeShipRemaining = Math.max(0, 200000 - subtotal);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-ink/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Giỏ hàng Cường Cafe"
    >
      <div className="fixed inset-0" onClick={closeCart} aria-hidden="true" />

      <div className="relative z-10 flex h-full w-full max-w-md flex-col border-l-2 border-ink bg-paper shadow-2xl">
        <div className="flex items-center justify-between border-b-2 border-ink bg-surface px-5 py-4">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-tangerine" aria-hidden="true" />
            <h2 className="font-display text-xl font-extrabold text-ink">Giỏ hàng của bạn</h2>
          </div>
          <button
            type="button"
            onClick={closeCart}
            className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-paper text-ink hover:bg-matcha cursor-pointer"
            aria-label="Đóng giỏ hàng"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {items.length > 0 && (
          <div className="border-b-2 border-ink bg-matcha/60 px-5 py-2.5 text-xs font-semibold text-ink">
            {freeShipRemaining === 0 ? (
              <span>Đơn hàng của bạn đã đủ điều kiện miễn phí giao hàng!</span>
            ) : (
              <span>
                Mua thêm <strong>{formatVND(freeShipRemaining)}</strong> để được miễn phí giao hàng.
              </span>
            )}
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-ink bg-surface">
                <ShoppingBag className="h-8 w-8 text-muted" aria-hidden="true" />
              </div>
              <p className="font-display text-lg font-bold text-ink">Giỏ hàng đang trống</p>
              <p className="mt-1 max-w-xs text-sm text-muted">
                Chọn vài ly cà phê mát lạnh hoặc gói hạt rang mới để bắt đầu đơn hàng nhé.
              </p>
              <div className="mt-6 flex gap-3">
                <Link
                  href="/menu"
                  onClick={closeCart}
                  className="pop-btn rounded-full bg-tangerine px-5 py-2.5 text-sm font-bold text-paper"
                >
                  Xem Menu
                </Link>
                <Link
                  href="/cua-hang"
                  onClick={closeCart}
                  className="pop-btn rounded-full bg-matcha px-5 py-2.5 text-sm font-bold text-ink"
                >
                  Mua cà phê hạt
                </Link>
              </div>
            </div>
          ) : (
            <ul className="space-y-3.5">
              {items.map((item) => (
                <li
                  key={item.key}
                  className="flex gap-3.5 rounded-2xl border-2 border-ink bg-surface p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-20 shrink-0 rounded-xl border-2 border-ink object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-sm font-bold leading-snug text-ink">
                          {item.name}
                        </h3>
                        {item.options && (
                          <p className="mt-0.5 text-xs text-muted">{item.options}</p>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="rounded-lg p-1 text-muted hover:bg-paper hover:text-tangerine cursor-pointer"
                        aria-label={`Xóa ${item.name}`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-sm font-extrabold text-tangerine-dark">
                        {formatVND(item.price * item.quantity)}
                      </span>
                      <div className="flex items-center gap-1.5 rounded-full border-2 border-ink bg-paper px-1.5 py-0.5">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity - 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-surface cursor-pointer"
                          aria-label="Giảm số lượng"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="min-w-5 text-center text-xs font-bold">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.key, item.quantity + 1)}
                          className="flex h-6 w-6 items-center justify-center rounded-full hover:bg-surface cursor-pointer"
                          aria-label="Tăng số lượng"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t-2 border-ink bg-surface px-5 py-4">
            <div className="mb-3 flex items-center justify-between text-base font-bold text-ink">
              <span>Tạm tính</span>
              <span className="font-display text-xl font-extrabold text-tangerine-dark">
                {formatVND(subtotal)}
              </span>
            </div>
            <button
              type="button"
              onClick={openCheckout}
              className="pop-btn w-full rounded-full bg-tangerine py-3.5 text-center text-base font-extrabold text-paper cursor-pointer"
            >
              Tiến hành đặt hàng
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
