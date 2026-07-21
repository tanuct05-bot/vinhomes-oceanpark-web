import type { Metadata } from "next";
import { getListingsByGiaoDich } from "@/lib/listings";
import ListingsBrowser from "@/components/ListingsBrowser";

export const metadata: Metadata = {
  title: "Căn hộ bán tại Vinhomes Ocean Park",
  description: "Danh sách căn hộ, shophouse, biệt thự, liền kề đang rao bán tại Vinhomes Ocean Park, cập nhật liên tục.",
};

export default function MuaPage() {
  const listings = getListingsByGiaoDich("ban");
  const phanKhuOptions = Array.from(new Set(listings.map((l) => l.phanKhu))).sort();
  const loaiHinhOptions = Array.from(new Set(listings.map((l) => l.loaiHinh))).sort();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="mb-1 text-2xl font-bold">Căn hộ bán tại Vinhomes Ocean Park</h1>
      <p className="mb-6 text-sm text-muted">Danh sách được cập nhật trực tiếp từ dữ liệu do đội ngũ tư vấn tổng hợp.</p>
      <ListingsBrowser listings={listings} phanKhuOptions={phanKhuOptions} loaiHinhOptions={loaiHinhOptions} />
    </div>
  );
}
