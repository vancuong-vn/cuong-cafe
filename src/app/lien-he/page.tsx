"use client";

import React, { useState } from "react";
import { MapPin, Phone, Clock, Mail, CheckCircle2, ExternalLink } from "lucide-react";
import { BRAND } from "@/data/catalog";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [cupCount, setCupCount] = useState("10–20 ly");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="max-w-2xl">
        <h1 className="font-display text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
          Liên hệ &amp; Đặt đơn nhóm
        </h1>
        <p className="mt-3 text-base text-muted sm:text-lg">
          Ghé thẳng quầy, nhắn Zalo đặt nhanh, hoặc để lại thông tin nếu văn phòng/sự kiện của bạn cần đặt từ 10 ly trở lên (giảm ngay 15%).
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Branch & Direct Info */}
        <div className="space-y-5 lg:col-span-5">
          {BRAND.branches.map((branch) => (
            <div key={branch.name} className="pop-card rounded-3xl bg-surface p-6">
              <h2 className="font-display text-xl font-extrabold text-ink">{branch.name}</h2>
              <div className="mt-3 space-y-2.5 text-sm text-ink/85">
                <p className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-tangerine" aria-hidden="true" />
                  <span>{branch.address}</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <Clock className="h-4 w-4 shrink-0 text-tangerine" aria-hidden="true" />
                  <span>{branch.hours}</span>
                </p>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-muted">{branch.note}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  branch.address
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-extrabold text-tangerine-dark hover:underline"
              >
                Xem chỉ đường trên Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          ))}

          <div className="rounded-3xl border-2 border-ink bg-matcha p-6">
            <h3 className="font-display text-lg font-extrabold text-ink">Kênh hỗ trợ nhanh</h3>
            <div className="mt-3 space-y-2 text-sm font-semibold text-ink">
              <p className="flex items-center gap-2">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Hotline / Zalo: {BRAND.phone}
              </p>
              <p className="flex items-center gap-2">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email: {BRAND.email}
              </p>
            </div>
            <a
              href={BRAND.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pop-btn mt-4 inline-flex items-center gap-2 rounded-full bg-tangerine px-5 py-2.5 text-xs font-extrabold text-paper"
            >
              Nhắn Zalo ngay
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Group Order / Contact Form */}
        <div className="lg:col-span-7">
          <div className="pop-card rounded-[2rem] bg-paper p-6 sm:p-8">
            <h2 className="font-display text-2xl font-extrabold text-ink">
              Gửi yêu cầu đặt đơn nhóm / hợp tác
            </h2>
            <p className="mt-1.5 text-sm text-muted">
              Điền nhanh thông tin, Cường Cafe sẽ gọi hoặc nhắn Zalo báo giá ưu đãi trong vòng 15 phút.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl border-2 border-ink bg-matcha p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-ink" />
                  <div>
                    <h3 className="font-display text-lg font-extrabold text-ink">
                      Đã nhận thông tin của {name}!
                    </h3>
                    <p className="mt-1 text-sm text-ink/85">
                      Cường Cafe sẽ liên hệ qua số <strong>{phone}</strong> để chốt menu và ưu đãi giảm 15% cho đơn {cupCount} của bạn.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName("");
                        setPhone("");
                        setMessage("");
                      }}
                      className="pop-btn mt-4 rounded-full bg-paper px-5 py-2 text-xs font-extrabold text-ink cursor-pointer"
                    >
                      Gửi yêu cầu khác
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-bold text-ink">
                      Tên của bạn *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ví dụ: Ngọc Trâm"
                      className="w-full rounded-xl border-2 border-ink bg-surface px-4 py-3 text-sm"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-bold text-ink">
                      Số điện thoại / Zalo *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="09xx xxx xxx"
                      className="w-full rounded-xl border-2 border-ink bg-surface px-4 py-3 text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-cups" className="mb-1.5 block text-xs font-bold text-ink">
                    Số lượng dự kiến
                  </label>
                  <select
                    id="contact-cups"
                    value={cupCount}
                    onChange={(e) => setCupCount(e.target.value)}
                    className="w-full rounded-xl border-2 border-ink bg-surface px-4 py-3 text-sm font-semibold"
                  >
                    <option value="10–20 ly">10–20 ly (Giảm 15%)</option>
                    <option value="20–50 ly">20–50 ly (Giảm 18% + Freeship)</option>
                    <option value="Trên 50 ly / Sự kiện">Trên 50 ly / Sự kiện</option>
                    <option value="Mua sỉ cà phê hạt">Mua sỉ cà phê hạt / Quán hợp tác</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="mb-1.5 block text-xs font-bold text-ink">
                    Ghi chú thời gian &amp; món mong muốn
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ví dụ: Cần giao lúc 9h sáng thứ 6 tại tòa nhà Bitexco, gồm 8 cà phê sữa đá và 6 trà đào..."
                    className="w-full rounded-xl border-2 border-ink bg-surface px-4 py-3 text-sm"
                  />
                </div>

                <button
                  type="submit"
                  className="pop-btn w-full rounded-full bg-tangerine py-3.5 text-base font-extrabold text-paper cursor-pointer"
                >
                  Gửi yêu cầu báo giá nhanh
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
