import React from "react";
import Link from "next/link";
import { Zap, MapPin, Phone, Clock } from "lucide-react";
import { BRAND } from "@/data/catalog";

export function Footer() {
  return (
    <footer className="mt-auto border-t-2 border-ink bg-roast text-paper">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-paper bg-tangerine text-paper">
              <Zap className="h-5 w-5 fill-current" aria-hidden="true" />
            </span>
            <span className="font-display text-2xl font-extrabold tracking-tight">
              {BRAND.name}
            </span>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-paper/80">
            Cà phê Việt rang mới mỗi tuần, pha nhanh mang đi trong 3 phút. Tiếp năng lượng sạch và thật cho ngày dài năng động.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full bg-matcha px-3.5 py-1.5 text-xs font-bold text-ink">
            Freeship đơn từ 200.000đ nội thành TP.HCM
          </div>
        </div>

        <div className="space-y-3">
          <h3 className="font-display text-lg font-bold text-matcha">Khám phá</h3>
          <ul className="space-y-2 text-sm text-paper/85">
            <li>
              <Link href="/menu" className="hover:text-matcha hover:underline">
                Menu đồ uống tại quán
              </Link>
            </li>
            <li>
              <Link href="/cua-hang" className="hover:text-matcha hover:underline">
                Cà phê hạt &amp; Cold Brew đóng chai
              </Link>
            </li>
            <li>
              <Link href="/ve-chung-toi" className="hover:text-matcha hover:underline">
                Câu chuyện Cường Cafe
              </Link>
            </li>
            <li>
              <Link href="/lien-he" className="hover:text-matcha hover:underline">
                Đặt đơn nhóm văn phòng &amp; Liên hệ
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="font-display text-lg font-bold text-matcha">Ghé quán hoặc gọi ngay</h3>
          <ul className="space-y-2.5 text-sm text-paper/85">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-tangerine" aria-hidden="true" />
              <span>{BRAND.branches[0].address}</span>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-tangerine" aria-hidden="true" />
              <span>{BRAND.branches[0].hours}</span>
            </li>
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-tangerine" aria-hidden="true" />
              <span>Hotline &amp; Zalo: {BRAND.phone}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/15 py-5 text-center text-xs text-paper/65">
        © 2026 {BRAND.name}. Rang xay từ hạt Việt Nam.
      </div>
    </footer>
  );
}
