"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { Listing } from "@/lib/types";
import { filterListings } from "@/lib/listings";
import ListingCard from "@/components/ListingCard";

const GIA_BAN_STEPS = [
  { label: "Tất cả mức giá", min: undefined, max: undefined },
  { label: "Dưới 3 tỷ", min: undefined, max: 3000 },
  { label: "3 - 5 tỷ", min: 3000, max: 5000 },
  { label: "5 - 10 tỷ", min: 5000, max: 10000 },
  { label: "Trên 10 tỷ", min: 10000, max: undefined },
];

const GIA_THUE_STEPS = [
  { label: "Tất cả mức giá", min: undefined, max: undefined },
  { label: "Dưới 8 triệu/tháng", min: undefined, max: 8 },
  { label: "8 - 15 triệu/tháng", min: 8, max: 15 },
  { label: "15 - 30 triệu/tháng", min: 15, max: 30 },
  { label: "Trên 30 triệu/tháng", min: 30, max: undefined },
];

export default function ListingsBrowser({
  listings,
  phanKhuOptions,
  loaiHinhOptions,
}: {
  listings: Listing[];
  phanKhuOptions: string[];
  loaiHinhOptions: string[];
}) {
  const isBan = listings[0]?.giaoDich === "ban" || listings.every((l) => l.giaoDich === "ban");
  const giaSteps = isBan ? GIA_BAN_STEPS : GIA_THUE_STEPS;

  const [phanKhu, setPhanKhu] = useState("");
  const [loaiHinh, setLoaiHinh] = useState("");
  const [giaIndex, setGiaIndex] = useState(0);
  const [soPhongNgu, setSoPhongNgu] = useState("");
  const [keyword, setKeyword] = useState("");

  const filtered = useMemo(() => {
    const gia = giaSteps[giaIndex];
    return filterListings(listings, {
      phanKhu: phanKhu || undefined,
      loaiHinh: loaiHinh || undefined,
      giaMin: gia.min,
      giaMax: gia.max,
      soPhongNgu: soPhongNgu ? Number(soPhongNgu) : undefined,
      keyword: keyword || undefined,
    });
  }, [listings, phanKhu, loaiHinh, giaIndex, soPhongNgu, keyword, giaSteps]);

  return (
    <div>
      <div className="mb-6 grid gap-3 rounded-xl border border-border bg-card p-4 sm:grid-cols-2 lg:grid-cols-5">
        <div className="relative lg:col-span-2">
          <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
          <input
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Tìm theo mã căn, toà, mô tả..."
            className="w-full rounded-lg border border-border bg-background py-2 pl-9 pr-3 text-sm outline-none focus:border-brand"
          />
        </div>

        <select
          value={phanKhu}
          onChange={(e) => setPhanKhu(e.target.value)}
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
        >
          <option value="">Tất cả phân khu</option>
          {phanKhuOptions.map((p) => (
            <option key={p} value={p}>{p}</option>
          ))}
        </select>

        <select
          value={loaiHinh}
          onChange={(e) => setLoaiHinh(e.target.value)}
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
        >
          <option value="">Tất cả loại hình</option>
          {loaiHinhOptions.map((l) => (
            <option key={l} value={l}>{l}</option>
          ))}
        </select>

        <select
          value={giaIndex}
          onChange={(e) => setGiaIndex(Number(e.target.value))}
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand"
        >
          {giaSteps.map((g, i) => (
            <option key={g.label} value={i}>{g.label}</option>
          ))}
        </select>

        <select
          value={soPhongNgu}
          onChange={(e) => setSoPhongNgu(e.target.value)}
          className="rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus:border-brand lg:col-span-1"
        >
          <option value="">Số phòng ngủ</option>
          <option value="1">1+ PN</option>
          <option value="2">2+ PN</option>
          <option value="3">3+ PN</option>
          <option value="4">4+ PN</option>
        </select>
      </div>

      <p className="mb-4 text-sm text-muted">Tìm thấy {filtered.length} căn hộ</p>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-dashed border-border py-16 text-center text-muted">
          Không tìm thấy căn hộ phù hợp bộ lọc. Thử điều chỉnh lại bộ lọc.
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((l) => (
            <ListingCard key={l.id} listing={l} />
          ))}
        </div>
      )}
    </div>
  );
}
