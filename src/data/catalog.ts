export type DrinkCategory = "Cà phê Việt" | "Cold Brew" | "Matcha & Trà" | "Bánh ngọt";
export type ShopCategory = "Cà phê hạt" | "Cold Brew đóng chai" | "Combo tiết kiệm";

export interface MenuItem {
  id: string;
  name: string;
  category: DrinkCategory;
  price: number; // Base price for size M
  description: string;
  badge?: string;
  accentColor: string;
  image: string;
  customizable: boolean; // Drinks have size/sugar/ice; pastries don't
}

export interface ShopProduct {
  id: string;
  name: string;
  category: ShopCategory;
  price: number;
  description: string;
  roastLevel?: string;
  tastingNotes: string;
  badge?: string;
  image: string;
  variants: {
    label: string;
    priceDelta: number;
  }[];
  grindOptions?: string[];
}

export const BRAND = {
  name: "Cường Cafe",
  tagline: "Đậm vị rang mới, bật mood mỗi sáng",
  phone: "0886 756 067",
  zaloUrl: "https://zalo.me/0886756067",
  email: "hello@cuongcafe.vn",
  bankName: "MB Bank (Ngân hàng Quân đội)",
  bankQrImage: "/images/mb-qr.png",
  branches: [
    {
      name: "Cường Cafe — Quận 1 (Take-away Bar)",
      address: "42 Lý Tự Trọng, Phường Bến Nghé, Quận 1, TP.HCM",
      hours: "06:30 – 21:30 hằng ngày",
      note: "Giao nhanh 15 phút khu vực trung tâm, có chỗ ngồi nhanh 12 ghế.",
    },
    {
      name: "Cường Cafe — Bình Thạnh (Roastery & Chill)",
      address: "118 Nguyễn Gia Trí, Phường 25, Quận Bình Thạnh, TP.HCM",
      hours: "07:00 – 22:00 hằng ngày",
      note: "Không gian rộng rãi, ổ cắm từng bàn, rang mẻ mới thứ 2 & thứ 5.",
    },
  ],
};

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "cafe-sua-da",
    name: "Cà Phê Sữa Đá Sài Gòn",
    category: "Cà phê Việt",
    price: 32000,
    description: "Robusta Fine Đắk Lắk pha máy đậm đà, hòa cùng sữa đặc béo ngậy đánh bọt mịn.",
    badge: "Bán chạy nhất",
    accentColor: "#FF5A1F",
    image: "/images/hero-coffee.jpg",
    customizable: true,
  },
  {
    id: "cafe-muoi",
    name: "Cà Phê Muối Kem Béo",
    category: "Cà phê Việt",
    price: 39000,
    description: "Lớp kem muối biển đánh bông sánh mịn cân bằng trọn vị đắng thơm của espresso rang vừa.",
    badge: "Must-try",
    accentColor: "#FF5A1F",
    image: "/images/menu-drinks.jpg",
    customizable: true,
  },
  {
    id: "bac-xiu-kem-muoi",
    name: "Bạc Xỉu 3 Tầng",
    category: "Cà phê Việt",
    price: 36000,
    description: "Ngọt dịu, nhiều sữa tươi thanh mát, thêm một shot cà phê thơm nhẹ cho buổi sáng êm ái.",
    accentColor: "#F4EFE4",
    image: "/images/hero-coffee.jpg",
    customizable: true,
  },
  {
    id: "den-da-tinh-tao",
    name: "Đen Đá Tỉnh Táo",
    category: "Cà phê Việt",
    price: 28000,
    description: "100% Robusta mật ong nguyên chất, hậu ngọt sô-cô-la đen, nạp năng lượng tức thì.",
    accentColor: "#2E1F18",
    image: "/images/menu-drinks.jpg",
    customizable: true,
  },
  {
    id: "cold-brew-cam-sa",
    name: "Cold Brew Cam Vàng",
    category: "Cold Brew",
    price: 45000,
    description: "Ủ lạnh 18 giờ từ Arabica Cầu Đất kết hợp cam vàng tươi mọng, thanh mát cả buổi chiều.",
    badge: "Giải nhiệt",
    accentColor: "#C8F169",
    image: "/images/menu-drinks.jpg",
    customizable: true,
  },
  {
    id: "cold-brew-nguyen-ban",
    name: "Cold Brew Nguyên Bản 18h",
    category: "Cold Brew",
    price: 39000,
    description: "Êm mượt, ít chua gắt, hương thơm trái cây chín và vị ngọt tự nhiên kéo dài.",
    accentColor: "#F4EFE4",
    image: "/images/shop-beans-coldbrew.jpg",
    customizable: true,
  },
  {
    id: "matcha-espresso",
    name: "Matcha Espresso Fusion",
    category: "Matcha & Trà",
    price: 49000,
    description: "Bột matcha Uji Nhật Bản đánh tay hòa cùng sữa tươi và 1 shot espresso thơm nồng.",
    badge: "Gen Z chọn nhiều",
    accentColor: "#C8F169",
    image: "/images/hero-coffee.jpg",
    customizable: true,
  },
  {
    id: "matcha-latte-uji",
    name: "Matcha Latte Uji Đá",
    category: "Matcha & Trà",
    price: 45000,
    description: "Vị trà xanh umami rõ nét, không chát gắt, béo nhẹ cùng sữa tươi thanh trùng.",
    accentColor: "#C8F169",
    image: "/images/hero-coffee.jpg",
    customizable: true,
  },
  {
    id: "tra-dao-cam-sa",
    name: "Trà Đào Cam Sả Tươi",
    category: "Matcha & Trà",
    price: 39000,
    description: "Trà đen ủ nóng thơm lừng, đào miếng giòn sần sật và hương sả tươi mát lạnh.",
    accentColor: "#FF5A1F",
    image: "/images/menu-drinks.jpg",
    customizable: true,
  },
  {
    id: "croissant-bo-phap",
    name: "Croissant Bơ Pháp Nướng Giòn",
    category: "Bánh ngọt",
    price: 35000,
    description: "Nướng mới mỗi sáng, vỏ nghìn lớp giòn tan, thơm mùi bơ lạt tự nhiên.",
    accentColor: "#F4EFE4",
    image: "/images/about-cafe-bar.jpg",
    customizable: false,
  },
  {
    id: "tiramisu-espresso",
    name: "Tiramisu Cà Phê Cường",
    category: "Bánh ngọt",
    price: 42000,
    description: "Cốt bánh thấm đẫm espresso của quán, lớp kem mascarpone béo mịn phủ cacao đắng.",
    badge: "Món mới",
    accentColor: "#F4EFE4",
    image: "/images/about-cafe-bar.jpg",
    customizable: false,
  },
];

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: "bean-robusta-fine",
    name: "Robusta Fine Đắk Lắk — Đậm Tỉnh Táo",
    category: "Cà phê hạt",
    price: 135000,
    roastLevel: "Rang vừa đậm",
    tastingNotes: "Sô-cô-la đen, hạt phỉ, hậu ngọt sâu",
    description: "Thu hoạch chín đỏ tại Buôn Ma Thuột, sơ chế mật ong giúp vị đậm đà nhưng êm cổ, hợp pha phin và sữa đá.",
    badge: "Bán chạy",
    image: "/images/shop-beans-coldbrew.jpg",
    variants: [
      { label: "Gói 250g", priceDelta: 0 },
      { label: "Gói 500g", priceDelta: 120000 },
      { label: "Gói 1kg", priceDelta: 355000 },
    ],
    grindOptions: ["Nguyên hạt", "Xay pha phin", "Xay pha máy Espresso"],
  },
  {
    id: "bean-arabica-caudat",
    name: "Arabica Cầu Đất — Hương Cam Hoa",
    category: "Cà phê hạt",
    price: 165000,
    roastLevel: "Rang sáng vừa",
    tastingNotes: "Cam chín, hoa cà phê, vị chua thanh",
    description: "Hạt Arabica độ cao 1.500m từ Lâm Đồng, lý tưởng cho pha Cold Brew tại nhà hoặc Pour Over buổi sáng.",
    badge: "Rang mới mỗi tuần",
    image: "/images/shop-beans-coldbrew.jpg",
    variants: [
      { label: "Gói 250g", priceDelta: 0 },
      { label: "Gói 500g", priceDelta: 145000 },
    ],
    grindOptions: ["Nguyên hạt", "Xay pha Cold Brew", "Xay pha Pour Over"],
  },
  {
    id: "bean-signature-blend",
    name: "Cường Signature Blend (70/30)",
    category: "Cà phê hạt",
    price: 150000,
    roastLevel: "Rang vừa",
    tastingNotes: "Caramel, cacao, cân bằng béo thơm",
    description: "Công thức phối trộn độc quyền đang dùng tại quầy Cường Cafe: 70% Robusta Fine và 30% Arabica Cầu Đất.",
    image: "/images/shop-beans-coldbrew.jpg",
    variants: [
      { label: "Gói 250g", priceDelta: 0 },
      { label: "Gói 500g", priceDelta: 135000 },
    ],
    grindOptions: ["Nguyên hạt", "Xay pha phin", "Xay pha máy Espresso"],
  },
  {
    id: "bottle-coldbrew-original",
    name: "Chai Cold Brew Nguyên Bản 500ml",
    category: "Cold Brew đóng chai",
    price: 95000,
    tastingNotes: "Mượt mà, thơm trái cây chín, pha được 4–5 ly",
    description: "Ủ lạnh 18 tiếng, đóng chai thủy tinh kín giữ trọn hương thơm đến 5 ngày trong tủ lạnh. Mở nắp thêm đá là uống ngay.",
    badge: "Tiện lợi",
    image: "/images/shop-beans-coldbrew.jpg",
    variants: [
      { label: "1 Chai 500ml", priceDelta: 0 },
      { label: "Set 2 Chai (tiết kiệm 15k)", priceDelta: 80000 },
    ],
  },
  {
    id: "bottle-coldbrew-orange",
    name: "Chai Cold Brew Cam Quế 500ml",
    category: "Cold Brew đóng chai",
    price: 105000,
    tastingNotes: "Vỏ cam vàng tươi, thoảng hương quế ấm",
    description: "Vị thanh mát đầy sảng khoái, không đường tinh luyện, rất hợp cho dân văn phòng hoặc mang đi tập.",
    image: "/images/menu-drinks.jpg",
    variants: [
      { label: "1 Chai 500ml", priceDelta: 0 },
      { label: "Set 2 Chai (tiết kiệm 15k)", priceDelta: 90000 },
    ],
  },
  {
    id: "combo-van-phong",
    name: "Combo Tỉnh Táo Cả Tuần",
    category: "Combo tiết kiệm",
    price: 215000,
    tastingNotes: "1 Gói Signature 250g + 1 Chai Cold Brew 500ml",
    description: "Lựa chọn tiết kiệm 30.000đ cho người ghiền cà phê: vừa có chai uống liền sáng đi làm, vừa có gói rang xay cuối tuần.",
    badge: "Tiết kiệm 30k",
    image: "/images/hero-coffee.jpg",
    variants: [
      { label: "Nguyên hạt + Chai 500ml", priceDelta: 0 },
      { label: "Xay phin + Chai 500ml", priceDelta: 0 },
    ],
  },
];

export function formatVND(amount: number): string {
  return new Intl.NumberFormat("vi-VN").format(amount) + "đ";
}
