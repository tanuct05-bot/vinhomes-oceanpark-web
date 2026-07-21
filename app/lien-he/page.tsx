import type { Metadata } from "next";
import { Phone, MessageCircle, MapPin } from "lucide-react";
import { CONTACT_PHONE, CONTACT_ZALO } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Liên hệ tư vấn",
  description: "Liên hệ đội ngũ tư vấn để được hỗ trợ mua bán, cho thuê căn hộ tại Vinhomes Ocean Park.",
};

export default function LienHePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-2xl font-bold">Liên hệ tư vấn</h1>
      <p className="mt-2 text-muted">
        Để lại thông tin hoặc liên hệ trực tiếp, đội ngũ tư vấn sẽ hỗ trợ bạn tìm căn hộ phù hợp tại Vinhomes Ocean
        Park nhanh nhất.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <a
          href={`tel:${CONTACT_PHONE}`}
          className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 hover:border-brand"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/15 text-brand-dark">
            <Phone size={20} />
          </span>
          <div>
            <p className="font-semibold">Gọi điện thoại</p>
            <p className="text-sm text-muted">{CONTACT_PHONE}</p>
          </div>
        </a>

        <a
          href={`https://zalo.me/${CONTACT_ZALO.replace(/[^0-9]/g, "")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 rounded-xl border border-border bg-card p-5 hover:border-brand"
        >
          <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand/15 text-brand-dark">
            <MessageCircle size={20} />
          </span>
          <div>
            <p className="font-semibold">Chat Zalo</p>
            <p className="text-sm text-muted">{CONTACT_ZALO}</p>
          </div>
        </a>
      </div>

      <div className="mt-8 flex items-start gap-3 rounded-xl border border-border bg-card p-5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand-dark">
          <MapPin size={20} />
        </span>
        <div>
          <p className="font-semibold">Khu vực hoạt động</p>
          <p className="text-sm text-muted">
            Ocean Park 1 (Gia Lâm, Hà Nội), Ocean Park 2 - The Empire & Ocean Park 3 - The Crown (Văn Giang, Hưng Yên).
          </p>
        </div>
      </div>
    </div>
  );
}
