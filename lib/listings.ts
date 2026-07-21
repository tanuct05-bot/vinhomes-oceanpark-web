import listingsData from "@/data/listings.json";
import type { GiaoDich, Listing } from "@/lib/types";

const listings = listingsData as Listing[];

export function getAllListings(): Listing[] {
  return listings;
}

export function getListingsByGiaoDich(giaoDich: GiaoDich): Listing[] {
  return listings.filter((l) => l.giaoDich === giaoDich);
}

export function getListingBySlug(slug: string): Listing | undefined {
  return listings.find((l) => l.slug === slug);
}

export function getPhanKhuOptions(): string[] {
  return Array.from(new Set(listings.map((l) => l.phanKhu))).sort();
}

export function getLoaiHinhOptions(): string[] {
  return Array.from(new Set(listings.map((l) => l.loaiHinh))).sort();
}

export interface ListingFilters {
  phanKhu?: string;
  loaiHinh?: string;
  giaMin?: number;
  giaMax?: number;
  dienTichMin?: number;
  dienTichMax?: number;
  soPhongNgu?: number;
  keyword?: string;
}

export function filterListings(source: Listing[], filters: ListingFilters): Listing[] {
  return source.filter((l) => {
    if (filters.phanKhu && l.phanKhu !== filters.phanKhu) return false;
    if (filters.loaiHinh && l.loaiHinh !== filters.loaiHinh) return false;
    if (filters.giaMin !== undefined && l.gia < filters.giaMin) return false;
    if (filters.giaMax !== undefined && l.gia > filters.giaMax) return false;
    if (filters.dienTichMin !== undefined && l.dienTich < filters.dienTichMin) return false;
    if (filters.dienTichMax !== undefined && l.dienTich > filters.dienTichMax) return false;
    if (filters.soPhongNgu !== undefined && (l.soPhongNgu ?? 0) < filters.soPhongNgu) return false;
    if (filters.keyword) {
      const kw = filters.keyword.toLowerCase();
      const haystack = `${l.maCan} ${l.phanKhu} ${l.toaNha ?? ""} ${l.moTa ?? ""}`.toLowerCase();
      if (!haystack.includes(kw)) return false;
    }
    return true;
  });
}

export function formatGia(gia: number, giaoDich: GiaoDich): string {
  const trieu = gia;
  if (trieu >= 1000) {
    const tyValue = trieu / 1000;
    const formatted = tyValue % 1 === 0 ? tyValue.toFixed(0) : tyValue.toFixed(2);
    return giaoDich === "ban" ? `${formatted} tỷ` : `${formatted} tỷ/tháng`;
  }
  return giaoDich === "ban" ? `${trieu.toLocaleString("vi-VN")} triệu` : `${trieu.toLocaleString("vi-VN")} triệu/tháng`;
}

export function slugify(input: string): string {
  return input
    .toString()
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
