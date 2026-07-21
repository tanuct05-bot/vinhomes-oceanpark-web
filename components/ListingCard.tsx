import Link from "next/link";
import { BedDouble, Bath, Ruler, MapPin } from "lucide-react";
import type { Listing } from "@/lib/types";
import { formatGia } from "@/lib/listings";

const TINH_TRANG_LABEL: Record<Listing["tinhTrang"], string> = {
  con_hang: "Còn hàng",
  da_giao_dich: "Đã giao dịch",
  tam_ngung: "Tạm ngừng",
};

export default function ListingCard({ listing }: { listing: Listing }) {
  const cover = listing.hinhAnh[0];

  return (
    <Link
      href={`/can-ho/${listing.slug}`}
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition hover:shadow-md"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand/10">
        {cover ? (
          // eslint-disable-next-line @next/next/no-img-element -- ảnh đến từ URL bất kỳ do admin nhập qua Excel, không thể khai báo trước remotePatterns cho next/image
          <img
            src={cover}
            alt={listing.maCan}
            loading="lazy"
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-muted">Chưa có ảnh</div>
        )}
        <span className="absolute left-2 top-2 rounded-full bg-brand px-2.5 py-1 text-xs font-medium text-white">
          {listing.giaoDich === "ban" ? "Bán" : "Cho thuê"}
        </span>
        {listing.tinhTrang !== "con_hang" && (
          <span className="absolute right-2 top-2 rounded-full bg-black/60 px-2.5 py-1 text-xs font-medium text-white">
            {TINH_TRANG_LABEL[listing.tinhTrang]}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="flex items-center gap-1 text-xs text-muted">
          <MapPin size={13} /> {listing.phanKhu}
        </p>
        <h3 className="font-semibold leading-snug">
          {listing.loaiHinh} {listing.maCan}
        </h3>
        <div className="flex flex-wrap gap-3 text-xs text-muted">
          <span className="flex items-center gap-1"><Ruler size={13} /> {listing.dienTich} m²</span>
          {listing.soPhongNgu !== undefined && (
            <span className="flex items-center gap-1"><BedDouble size={13} /> {listing.soPhongNgu} PN</span>
          )}
          {listing.soWc !== undefined && (
            <span className="flex items-center gap-1"><Bath size={13} /> {listing.soWc} WC</span>
          )}
        </div>
        <p className="mt-auto pt-2 text-lg font-bold text-brand-dark">{formatGia(listing.gia, listing.giaoDich)}</p>
      </div>
    </Link>
  );
}
