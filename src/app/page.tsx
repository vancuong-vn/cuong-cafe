import React from "react";
import Link from "next/link";
import { Flame, Truck, Sparkles, Clock } from "lucide-react";
import { HomeBestSellers } from "@/components/HomeBestSellers";

const REVIEWS = [
  {
    name: "Khánh Linh — Designer, Quận 1",
    text: "Sáng nào cũng ghé Cường Cafe lấy 1 ly cà phê muối mang lên công ty. Kem béo không bị ngọt gắt, pha cực nhanh chưa tới 3 phút.",
  },
  {
    name: "Minh Khôi — Lập trình viên, Bình Thạnh",
    text: "Mua chai Cold Brew 500ml để tủ lạnh uống được 4–5 ngày, tính ra rẻ hơn mua lẻ mà vị thơm mùi cam cực kỳ tỉnh táo.",
  },
  {
    name: "Thảo Vy — Chủ shop online",
    text: "Team hay đặt combo 12 ly buổi chiều, quán giao đúng giờ, đóng đá riêng kỹ nên nhận được vẫn còn lạnh và đậm vị.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b-2 border-ink bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:grid-cols-12 md:py-16">
          <div className="space-y-6 md:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-ink bg-matcha px-4 py-1.5 text-sm font-bold text-ink shadow-[2px_2px_0_#181412]">
              <Flame className="h-4 w-4 text-tangerine-dark" aria-hidden="true" />
              Rang mẻ mới mỗi thứ 2 &amp; thứ 5
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[3.5rem]">
              Cà phê rang mới, bật mood chỉ trong 3 phút.
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              Từ ly cà phê sữa đá Sài Gòn đậm vị mang đi mỗi sáng đến hạt Robusta Fine và Cold Brew đóng chai ủ lạnh 18 giờ — tất cả đều được pha và rang trực tiếp tại Cường Cafe.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-1">
              <Link
                href="/menu"
                className="pop-btn rounded-full bg-tangerine px-7 py-3.5 text-base font-extrabold text-paper"
              >
                Đặt nước ngay
              </Link>
              <Link
                href="/cua-hang"
                className="pop-btn rounded-full bg-surface px-7 py-3.5 text-base font-extrabold text-ink hover:bg-matcha"
              >
                Mua cà phê hạt &amp; chai
              </Link>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-sm font-semibold text-ink/85">
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-tangerine" aria-hidden="true" />
                Pha mang đi 3 phút
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-tangerine" aria-hidden="true" />
                Freeship đơn từ 200k
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-4 w-4 text-tangerine" aria-hidden="true" />
                100% hạt Việt nguyên chất
              </span>
            </div>
          </div>

          <div className="md:col-span-6">
            <div className="relative">
              <div className="pop-card overflow-hidden rounded-[2rem] bg-surface">
                <img
                  src="/images/hero-coffee.jpg"
                  alt="Cà phê sữa đá và Matcha Espresso mang đi của Cường Cafe"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="pop-card absolute -bottom-4 -left-2 rounded-2xl bg-matcha px-4 py-2.5 sm:left-4">
                <p className="font-display text-sm font-extrabold text-ink">
                  Giảm 15% đơn nhóm từ 10 ly
                </p>
                <p className="text-xs font-medium text-ink/80">Giao nhanh văn phòng nội thành</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              Món khách gọi nhiều nhất
            </h2>
            <p className="mt-2 max-w-xl text-base text-muted">
              Chọn nhanh size M chuẩn gu của quán hoặc bấm xem toàn bộ Menu để tùy chỉnh độ ngọt và đá theo ý thích.
            </p>
          </div>
          <Link
            href="/menu"
            className="pop-btn self-start rounded-full bg-surface px-5 py-2.5 text-sm font-extrabold text-ink hover:bg-matcha sm:self-auto"
          >
            Xem toàn bộ Menu
          </Link>
        </div>

        <HomeBestSellers />
      </section>

      {/* Shop spotlight (Dark roast contrast band) */}
      <section className="border-y-2 border-ink bg-roast text-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="overflow-hidden rounded-[2rem] border-2 border-paper bg-paper/10 shadow-[6px_6px_0_#FF5A1F]">
              <img
                src="/images/shop-beans-coldbrew.jpg"
                alt="Túi cà phê hạt rang xay và chai Cold Brew 500ml của Cường Cafe"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="space-y-5 md:col-span-7">
            <span className="inline-block rounded-full bg-matcha px-4 py-1 text-xs font-extrabold text-ink">
              Mang Cường Cafe về nhà
            </span>
            <h2 className="font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              Cà phê hạt rang mới &amp; Cold Brew đóng chai 500ml
            </h2>
            <p className="max-w-xl text-base leading-relaxed text-paper/80">
              Không kịp ghé quán mỗi sáng? Mở tủ lạnh rót ngay ly Cold Brew ủ 18 tiếng mát lạnh, hoặc tự pha phin từ hạt Robusta Fine Đắk Lắk và Arabica Cầu Đất được xay theo đúng dụng cụ bạn có.
            </p>
            <div className="grid gap-3 pt-1 sm:grid-cols-2">
              <div className="rounded-2xl border border-paper/20 bg-paper/5 p-4">
                <p className="font-display text-lg font-bold text-matcha">Từ 135.000đ / 250g</p>
                <p className="mt-1 text-sm text-paper/75">
                  Miễn phí xay theo yêu cầu: pha phin, pha máy hoặc Cold Brew.
                </p>
              </div>
              <div className="rounded-2xl border border-paper/20 bg-paper/5 p-4">
                <p className="font-display text-lg font-bold text-matcha">95.000đ / Chai 500ml</p>
                <p className="mt-1 text-sm text-paper/75">
                  Rót được 4–5 ly tại nhà, giữ lạnh tươi ngon suốt 5 ngày.
                </p>
              </div>
            </div>
            <div className="pt-2">
              <Link
                href="/cua-hang"
                className="pop-btn inline-block rounded-full bg-tangerine px-7 py-3.5 text-base font-extrabold text-paper"
              >
                Ghé Cửa hàng ngay
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews & Group Order CTA */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          Khách quen nói gì về Cường Cafe
        </h2>

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {REVIEWS.map((review) => (
            <blockquote
              key={review.name}
              className="rounded-3xl border-2 border-ink bg-surface p-6"
            >
              <p className="text-sm leading-relaxed text-ink/90">&ldquo;{review.text}&rdquo;</p>
              <footer className="mt-4 font-display text-sm font-bold text-tangerine-dark">
                {review.name}
              </footer>
            </blockquote>
          ))}
        </div>

        <div className="pop-card mt-12 flex flex-col items-start justify-between gap-6 rounded-[2rem] bg-matcha p-8 sm:flex-row sm:items-center">
          <div>
            <h3 className="font-display text-2xl font-extrabold text-ink sm:text-3xl">
              Cần đặt cà phê cho cả team văn phòng?
            </h3>
            <p className="mt-1.5 max-w-xl text-sm font-medium text-ink/85 sm:text-base">
              Đơn từ 10 ly được giảm ngay 15%, đóng đá riêng từng ly và giao đúng giờ họp.
            </p>
          </div>
          <Link
            href="/lien-he"
            className="pop-btn shrink-0 rounded-full bg-ink px-7 py-3.5 text-sm font-extrabold text-paper hover:bg-tangerine"
          >
            Đặt đơn nhóm ngay
          </Link>
        </div>
      </section>
    </div>
  );
}
