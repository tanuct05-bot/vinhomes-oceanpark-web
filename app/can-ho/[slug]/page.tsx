import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BedDouble, Bath, Compass, Layers, MapPin, Phone, Ruler } from "lucide-react";
import { getAllListings, getListingBySlug, formatGia } from "@/lib/listings";
import { SITE_URL } from "@/lib/seo";
import ListingCard from "@/components/ListingCard";

export function generateStaticParams() {
  return getAllListings().map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) return {};

  const title = `${listing.loaiHinh} ${listing.maCan} - ${listing.phanKhu}`;
  const description = `${listing.giaoDich === "ban" ? "Bán" : "Cho thuê"} ${listing.loaiHinh.toLowerCase()} ${listing.dienTich}m² tại ${listing.phanKhu}, giá ${formatGia(listing.gia, listing.giaoDich)}.`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: listing.hinhAnh.length > 0 ? listing.hinhAnh : undefined,
    },
  };
}

const TINH_TRANG_LABEL: Record<string, string> = {
  con_hang: "Còn hàng",
  da_giao_dich: "Đã giao dịch",
  tam_ngung: "Tạm ngừng",
};

export default async function ListingDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const listing = getListingBySlug(slug);
  if (!listing) notFound();

  const related = getAllListings()
    .filter((l) => l.slug !== listing.slug && l.phanKhu === listing.phanKhu && l.giaoDich === listing.giaoDich)
    .slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: `${listing.loaiHinh} ${listing.maCan}`,
    description: listing.moTa,
    url: `${SITE_URL}/can-ho/${listing.slug}`,
    image: listing.hinhAnh,
    offers: {
      "@type": "Offer",
      price: listing.gia * 1_000_000,
      priceCurrency: "VND",
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <nav className="mb-4 text-xs text-muted">
        <Link href="/" className="hover:text-brand">Trang chủ</Link>
        <span className="mx-1">/</span>
        <Link href={listing.giaoDich === "ban" ? "/mua" : "/cho-thue"} className="hover:text-brand">
          {listing.giaoDich === "ban" ? "Căn hộ bán" : "Căn hộ cho thuê"}
        </Link>
        <span className="mx-1">/</span>
        <span>{listing.maCan}</span>
      </nav>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Gallery images={listing.hinhAnh} alt={listing.maCan} />

          <div className="mt-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-brand px-3 py-1 text-xs font-medium text-white">
                {listing.giaoDich === "ban" ? "Bán" : "Cho thuê"}
              </span>
              <span className="rounded-full bg-brand/10 px-3 py-1 text-xs font-medium text-brand-dark">
                {TINH_TRANG_LABEL[listing.tinhTrang]}
              </span>
            </div>
            <h1 className="mt-3 text-2xl font-bold">{listing.loaiHinh} {listing.maCan}</h1>
            <p className="mt-1 flex items-center gap-1 text-sm text-muted">
              <MapPin size={14} /> {listing.phanKhu}
              {listing.toaNha ? ` · Toà ${listing.toaNha}` : ""}
            </p>
            <p className="mt-4 text-3xl font-extrabold text-brand-dark">{formatGia(listing.gia, listing.giaoDich)}</p>

            <div className="mt-6 grid grid-cols-2 gap-4 rounded-xl border border-border bg-card p-4 sm:grid-cols-4">
              <Spec icon={<Ruler size={18} />} label="Diện tích" value={`${listing.dienTich} m²`} />
              {listing.soPhongNgu !== undefined && (
                <Spec icon={<BedDouble size={18} />} label="Phòng ngủ" value={`${listing.soPhongNgu}`} />
              )}
              {listing.soWc !== undefined && <Spec icon={<Bath size={18} />} label="WC" value={`${listing.soWc}`} />}
              {listing.huong && <Spec icon={<Compass size={18} />} label="Hướng" value={listing.huong} />}
              {listing.tang && <Spec icon={<Layers size={18} />} label="Tầng" value={listing.tang} />}
            </div>

            {listing.moTa && (
              <div className="mt-6">
                <h2 className="mb-2 font-semibold">Mô tả</h2>
                <p className="whitespace-pre-line text-sm text-foreground/90">{listing.moTa}</p>
              </div>
            )}
          </div>
        </div>

        <aside className="h-fit rounded-xl border border-border bg-card p-5">
          <p className="font-semibold">Liên hệ tư vấn</p>
          {listing.lienHe && <p className="mt-2 text-sm text-muted">Người phụ trách: {listing.lienHe}</p>}
          <div className="mt-4 flex flex-col gap-2">
            {listing.soDienThoai && (
              <a
                href={`tel:${listing.soDienThoai}`}
                className="flex items-center justify-center gap-2 rounded-lg bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
              >
                <Phone size={16} /> Gọi {listing.soDienThoai}
              </a>
            )}
            {listing.zalo && (
              <a
                href={`https://zalo.me/${listing.zalo.replace(/[^0-9]/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-lg border border-brand px-4 py-3 text-sm font-semibold text-brand-dark hover:bg-brand/10"
              >
                Chat Zalo
              </a>
            )}
          </div>
          <p className="mt-4 text-xs text-muted">Mã căn: {listing.maCan}</p>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-14">
          <h2 className="mb-4 text-xl font-bold">Căn hộ cùng phân khu</h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

function Spec({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="mb-1 text-brand-dark">{icon}</div>
      <p className="text-sm font-semibold">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}

function Gallery({ images, alt }: { images: string[]; alt: string }) {
  if (images.length === 0) {
    return (
      <div className="flex aspect-video items-center justify-center rounded-xl border border-border bg-brand/10 text-muted">
        Chưa có ảnh
      </div>
    );
  }

  return (
    <div className="grid gap-2" style={{ gridTemplateColumns: images.length > 1 ? "2fr 1fr" : "1fr" }}>
      {/* eslint-disable-next-line @next/next/no-img-element -- ảnh đến từ URL bất kỳ do admin nhập qua Excel */}
      <img src={images[0]} alt={alt} className="aspect-video w-full rounded-xl object-cover" />
      {images.length > 1 && (
        <div className="grid grid-rows-2 gap-2">
          {images.slice(1, 3).map((img, i) => (
            // eslint-disable-next-line @next/next/no-img-element -- ảnh đến từ URL bất kỳ do admin nhập qua Excel
            <img key={img + i} src={img} alt={`${alt} ${i + 2}`} className="h-full w-full rounded-xl object-cover" />
          ))}
        </div>
      )}
    </div>
  );
}
