"use client";

import React, { useState } from "react";
import { X, CheckCircle2, Copy, Check, ExternalLink, QrCode } from "lucide-react";
import { useCart, PlacedOrder } from "@/context/CartContext";
import { BRAND, formatVND } from "@/data/catalog";

export function CheckoutModal() {
  const {
    items,
    subtotal,
    isCheckoutOpen,
    closeCheckout,
    placeOrder,
    lastOrder,
    clearLastOrder,
  } = useCart();

  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [deliveryMode, setDeliveryMode] = useState<"delivery" | "pickup">("delivery");
  const [address, setAddress] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  if (!isCheckoutOpen) return null;

  const shippingFee = deliveryMode === "pickup" || subtotal >= 200000 ? 0 : 20000;
  const total = subtotal + shippingFee;

  const handleClose = () => {
    clearLastOrder();
    setError("");
    closeCheckout();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim()) {
      setError("Vui lòng nhập họ tên và số điện thoại để quán liên hệ xác nhận đơn.");
      return;
    }
    if (deliveryMode === "delivery" && !address.trim()) {
      setError("Vui lòng nhập địa chỉ giao hàng.");
      return;
    }
    setError("");
    placeOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      deliveryMode,
      address: deliveryMode === "pickup" ? BRAND.branches[0].address : address.trim(),
      note: note.trim(),
    });
  };

  const buildOrderSummaryText = (order: PlacedOrder) => {
    const itemLines = order.items
      .map(
        (i) =>
          `- ${i.name}${i.options ? ` (${i.options})` : ""} x${i.quantity}: ${formatVND(
            i.price * i.quantity
          )}`
      )
      .join("\n");
    return [
      `ĐƠN HÀNG ${order.orderCode} - ${BRAND.name}`,
      `Khách hàng: ${order.customerName} (${order.phone})`,
      `Hình thức: ${order.deliveryMode === "pickup" ? "Đến lấy tại quán" : "Giao tận nơi"}`,
      `Địa chỉ: ${order.address}`,
      order.note ? `Ghi chú: ${order.note}` : "",
      `---`,
      itemLines,
      `---`,
      `Tổng thanh toán: ${formatVND(order.total)}`,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleCopySummary = async (order: PlacedOrder) => {
    try {
      await navigator.clipboard.writeText(buildOrderSummaryText(order));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback if clipboard blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Xác nhận đơn hàng"
    >
      <div className="fixed inset-0" onClick={handleClose} aria-hidden="true" />

      <div className="relative z-10 max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-ink bg-paper p-6 shadow-[6px_6px_0_#181412]">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="font-display text-2xl font-extrabold text-ink">
            {lastOrder ? "Đặt hàng thành công!" : "Thông tin đặt hàng"}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-surface text-ink hover:bg-matcha cursor-pointer"
            aria-label="Đóng cửa sổ đặt hàng"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {lastOrder ? (
          <div className="space-y-5">
            <div className="flex items-start gap-3 rounded-2xl border-2 border-ink bg-matcha p-4">
              <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-ink" />
              <div>
                <p className="font-display text-lg font-extrabold text-ink">
                  Mã đơn: {lastOrder.orderCode}
                </p>
                <p className="text-sm text-ink/85">
                  Quán đã tạo xong thông tin đơn. Bạn có thể chuyển khoản nhanh bằng QR bên dưới hoặc gửi tin nhắn đơn qua Zalo để quán pha ngay.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-ink bg-surface p-4">
              <div className="flex flex-col items-center gap-4 sm:flex-row">
                <div className="flex h-40 w-40 shrink-0 flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-ink bg-white p-1.5 text-center">
                  <img
                    src={BRAND.bankQrImage}
                    alt={`Mã QR chuyển khoản ${BRAND.bankName}`}
                    className="h-full w-full rounded-xl object-contain"
                  />
                </div>
                <div className="space-y-1.5 text-sm">
                  <div className="inline-flex items-center gap-1.5 font-bold text-ink">
                    <QrCode className="h-4 w-4 text-tangerine" />
                    Quét mã QR chuyển khoản
                  </div>
                  <p className="text-muted">
                    Ngân hàng: <strong className="text-ink">{BRAND.bankName}</strong>
                  </p>
                  <p className="text-muted">
                    Số tiền:{" "}
                    <strong className="text-tangerine-dark">{formatVND(lastOrder.total)}</strong>
                  </p>
                  <p className="text-muted">
                    Nội dung CK: <strong className="text-ink">{lastOrder.orderCode}</strong>
                  </p>
                  <p className="text-xs text-muted">
                    Quét mã bằng app ngân hàng rồi gửi biên lai qua Zalo giúp quán xác nhận nhanh.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => handleCopySummary(lastOrder)}
                className="pop-btn flex flex-1 items-center justify-center gap-2 rounded-full bg-surface px-4 py-3 text-sm font-bold text-ink cursor-pointer"
              >
                {copied ? <Check className="h-4 w-4 text-tangerine" /> : <Copy className="h-4 w-4" />}
                {copied ? "Đã copy nội dung đơn" : "Copy tóm tắt đơn"}
              </button>
              <a
                href={BRAND.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pop-btn flex flex-1 items-center justify-center gap-2 rounded-full bg-tangerine px-4 py-3 text-sm font-bold text-paper"
              >
                Gửi đơn qua Zalo
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setDeliveryMode("delivery")}
                className={`rounded-xl border-2 border-ink py-2.5 text-sm font-bold cursor-pointer ${
                  deliveryMode === "delivery"
                    ? "bg-matcha text-ink shadow-[2px_2px_0_#181412]"
                    : "bg-surface text-muted hover:text-ink"
                }`}
              >
                Giao tận nơi
              </button>
              <button
                type="button"
                onClick={() => setDeliveryMode("pickup")}
                className={`rounded-xl border-2 border-ink py-2.5 text-sm font-bold cursor-pointer ${
                  deliveryMode === "pickup"
                    ? "bg-matcha text-ink shadow-[2px_2px_0_#181412]"
                    : "bg-surface text-muted hover:text-ink"
                }`}
              >
                Đến quán lấy (0đ ship)
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="checkout-name" className="mb-1 block text-xs font-bold text-ink">
                  Họ và tên *
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ví dụ: Minh Anh"
                  className="w-full rounded-xl border-2 border-ink bg-paper px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label htmlFor="checkout-phone" className="mb-1 block text-xs font-bold text-ink">
                  Số điện thoại / Zalo *
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09xx xxx xxx"
                  className="w-full rounded-xl border-2 border-ink bg-paper px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            {deliveryMode === "delivery" ? (
              <div>
                <label htmlFor="checkout-address" className="mb-1 block text-xs font-bold text-ink">
                  Địa chỉ giao hàng *
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Số nhà, tên đường, phường/quận..."
                  className="w-full rounded-xl border-2 border-ink bg-paper px-3.5 py-2.5 text-sm"
                />
              </div>
            ) : (
              <div className="rounded-xl border-2 border-ink bg-surface px-3.5 py-2.5 text-xs text-ink">
                <strong>Nhận tại quầy:</strong> {BRAND.branches[0].address} (sẵn sàng sau ~10 phút)
              </div>
            )}

            <div>
              <label htmlFor="checkout-note" className="mb-1 block text-xs font-bold text-ink">
                Ghi chú thêm (không bắt buộc)
              </label>
              <input
                id="checkout-note"
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ví dụ: Để đá riêng, giao giờ nghỉ trưa..."
                className="w-full rounded-xl border-2 border-ink bg-paper px-3.5 py-2.5 text-sm"
              />
            </div>

            <div className="space-y-1.5 rounded-2xl border-2 border-ink bg-surface p-4 text-sm">
              <div className="flex justify-between text-muted">
                <span>Tiền món ({items.reduce((s, i) => s + i.quantity, 0)} sản phẩm)</span>
                <span className="font-semibold text-ink">{formatVND(subtotal)}</span>
              </div>
              <div className="flex justify-between text-muted">
                <span>Phí giao hàng</span>
                <span className="font-semibold text-ink">
                  {shippingFee === 0 ? "Miễn phí" : formatVND(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between border-t border-ink/20 pt-2 text-base font-extrabold text-ink">
                <span>Tổng thanh toán</span>
                <span className="font-display text-lg text-tangerine-dark">{formatVND(total)}</span>
              </div>
            </div>

            {error && <p className="text-sm font-semibold text-tangerine-dark">{error}</p>}

            <button
              type="submit"
              className="pop-btn w-full rounded-full bg-tangerine py-3.5 text-base font-extrabold text-paper cursor-pointer"
            >
              Xác nhận đặt đơn ({formatVND(total)})
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
