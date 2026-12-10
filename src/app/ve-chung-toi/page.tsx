import React from "react";
import Link from "next/link";
import { Coffee, Flame, Timer, MapPin } from "lucide-react";
import { BRAND } from "@/data/catalog";

const VALUES = [
  {
    icon: Coffee,
    title: "100% hạt Việt hái chín",
    description:
      "Chúng tôi làm việc trực tiếp với nông hộ tại Buôn Ma Thuột và Cầu Đất, chỉ chọn hạt chín đỏ để vị cà phê đậm nhưng không gắt hay khét.",
  },
  {
    icon: Flame,
    title: "Rang mẻ nhỏ mỗi tuần",
    description:
      "Cà phê không bao giờ nằm kho hàng tháng. Mỗi thứ 2 và thứ 5, xưởng rang mẻ mới để ly cà phê bạn cầm trên tay luôn thơm ngào ngạt.",
  },
  {
    icon: Timer,
    title: "Nhanh gọn chuẩn nhịp sống trẻ",
    description:
      "Từ lúc gọi món đến khi cầm ly mang đi chỉ mất khoảng 3 phút — đủ nhanh để kịp giờ làm, đủ ngon để bạn muốn quay lại mỗi sáng.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="space-y-5 lg:col-span-6">
          <span className="inline-block rounded-full border-2 border-ink bg-matcha px-4 py-1 text-xs font-extrabold text-ink">
            Câu chuyện Cường Cafe
          </span>
          <h1 className="font-display text-4xl font-extrabold leading-tight tracking-tight text-ink sm:text-5xl">
            Cà phê ngon không cần cầu kỳ, chỉ cần thật và đúng lúc bạn cần.
          </h1>
          <p className="text-base leading-relaxed text-muted sm:text-lg">
            Cường Cafe bắt đầu từ một quầy take-away nhỏ tại Quận 1 với mong muốn rất đơn giản: giúp người trẻ bận rộn uống được ly cà phê Việt nguyên chất, rang mới, giá hợp lý mà không phải chờ đợi lâu.
          </p>
          <p className="text-base leading-relaxed text-muted">
            Hôm nay, bên cạnh hai quầy pha chế tại Sài Gòn, chúng tôi còn đóng gói cà phê hạt rang xay và ủ lạnh Cold Brew đóng chai để bạn luôn có sẵn năng lượng sạch tại nhà hoặc văn phòng.
          </p>
        </div>

        <div className="lg:col-span-6">
          <div className="pop-card overflow-hidden rounded-[2rem] bg-surface">
            <img
              src="/images/about-cafe-bar.jpg"
              alt="Quầy pha chế hiện đại đầy nắng của Cường Cafe tại Sài Gòn"
              className="aspect-[16/10] w-full object-cover"
            />
          </div>
        </div>
      </div>

      <section className="mt-16">
        <h2 className="font-display text-3xl font-extrabold text-ink">
          3 điều Cường Cafe luôn giữ vững
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {VALUES.map((v) => {
            const Icon = v.icon;
            return (
              <div
                key={v.title}
                className="pop-card rounded-3xl bg-surface p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-ink bg-tangerine text-paper">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-extrabold text-ink">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{v.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mt-16 rounded-[2rem] border-2 border-ink bg-roast p-8 text-paper sm:p-10">
        <h2 className="font-display text-3xl font-extrabold text-matcha">
          Ghé thăm 2 không gian của Cường Cafe
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {BRAND.branches.map((branch) => (
            <div
              key={branch.name}
              className="rounded-2xl border-2 border-paper/20 bg-paper/5 p-5"
            >
              <h3 className="font-display text-lg font-bold text-paper">{branch.name}</h3>
              <p className="mt-2 flex items-start gap-2 text-sm text-paper/85">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-tangerine" aria-hidden="true" />
                {branch.address}
              </p>
              <p className="mt-1.5 text-sm font-semibold text-matcha">{branch.hours}</p>
              <p className="mt-2 text-sm text-paper/75">{branch.note}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/menu"
            className="pop-btn rounded-full bg-tangerine px-6 py-3 text-sm font-extrabold text-paper"
          >
            Xem Menu &amp; Đặt trước
          </Link>
          <Link
            href="/lien-he"
            className="pop-btn rounded-full bg-matcha px-6 py-3 text-sm font-extrabold text-ink"
          >
            Liên hệ &amp; Đặt đơn nhóm
          </Link>
        </div>
      </section>
    </div>
  );
}
