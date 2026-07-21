import Link from "next/link";
import { CONTACT_PHONE, SITE_NAME } from "@/lib/seo";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:grid-cols-3">
        <div>
          <p className="font-semibold text-brand-dark">{SITE_NAME}</p>
          <p className="mt-2 text-sm text-muted">
            Kênh thông tin mua bán & cho thuê căn hộ tại Vinhomes Ocean Park. Không phải trang thông tin chính thức của
            chủ đầu tư Vingroup/Vinhomes.
          </p>
        </div>
        <div>
          <p className="font-medium">Điều hướng</p>
          <ul className="mt-2 space-y-1 text-sm text-muted">
            <li><Link href="/mua" className="hover:text-brand">Căn hộ bán</Link></li>
            <li><Link href="/cho-thue" className="hover:text-brand">Căn hộ cho thuê</Link></li>
            <li><Link href="/lien-he" className="hover:text-brand">Liên hệ</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-medium">Liên hệ tư vấn</p>
          <p className="mt-2 text-sm text-muted">Hotline: {CONTACT_PHONE}</p>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted">
        © {new Date().getFullYear()} {SITE_NAME}. Thông tin do đội ngũ môi giới độc lập tổng hợp.
      </div>
    </footer>
  );
}
