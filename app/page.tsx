import Link from "next/link";
import { ArrowRight, Building2, KeyRound, MapPinned, ShieldCheck } from "lucide-react";
import { getAllListings, getListingsByGiaoDich } from "@/lib/listings";
import ListingCard from "@/components/ListingCard";
import { CONTACT_PHONE, CONTACT_ZALO } from "@/lib/seo";

export default function HomePage() {
  const all = getAllListings();
  const banListings = getListingsByGiaoDich("ban");
  const choThueListings = getListingsByGiaoDich("cho_thue");
  const phanKhuCount = new Set(all.map((l) => l.phanKhu)).size;

  const noiBat = [...all]
    .sort((a, b) => new Date(b.ngayDang).getTime() - new Date(a.ngayDang).getTime())
    .slice(0, 8);

  return (
    <div>
      <section className="border-b border-border bg-gradient-to-b from-brand/10 to-background">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <span className="inline-block rounded-full bg-brand/15 px-3 py-1 text-xs font-medium text-brand-dark">
              Ocean Park 1 · Ocean Park 2 - The Empire · Ocean Park 3 - The Crown
            </span>
            <h1 className="mt-4 text-3xl font-extrabold leading-tight sm:text-4xl">
              Mua bán & cho thuê căn hộ <span className="text-brand-dark">Vinhomes Ocean Park</span>
            </h1>
            <p className="mt-4 text-muted">
              Kênh thông tin tổng hợp căn hộ, shophouse, biệt thự, liền kề tại đại đô thị Vinhomes Ocean Park. Dữ liệu
              được đội ngũ tư vấn cập nhật thường xuyên, minh bạch giá và tình trạng thực tế.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/mua" className="inline-flex items-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-dark">
                Xem căn hộ bán <ArrowRight size={16} />
              </Link>
              <Link href="/cho-thue" className="inline-flex items-center gap-2 rounded-lg border border-brand px-5 py-3 text-sm font-semibold text-brand-dark hover:bg-brand/10">
                Xem căn hộ cho thuê
              </Link>
            </div>
            <dl className="mt-8 grid grid-cols-3 gap-4 text-center">
              <div>
                <dt className="text-2xl font-bold text-brand-dark">{banListings.length}</dt>
                <dd className="text-xs text-muted">Căn đang bán</dd>
              </div>
              <div>
                <dt className="text-2xl font-bold text-brand-dark">{choThueListings.length}</dt>
                <dd className="text-xs text-muted">Căn đang cho thuê</dd>
              </div>
              <div>
                <dt className="text-2xl font-bold text-brand-dark">{phanKhuCount}</dt>
                <dd className="text-xs text-muted">Phân khu</dd>
              </div>
            </dl>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <FeatureCard icon={<Building2 size={20} />} title="Đa dạng loại hình" desc="Chung cư, shophouse, biệt thự, liền kề" />
            <FeatureCard icon={<MapPinned size={20} />} title="Đủ 3 phân khu" desc="Ocean Park 1, 2 - The Empire, 3 - The Crown" />
            <FeatureCard icon={<KeyRound size={20} />} title="Bán & cho thuê" desc="Cập nhật cả hai nhu cầu giao dịch" />
            <FeatureCard icon={<ShieldCheck size={20} />} title="Dữ liệu minh bạch" desc="Giá, diện tích, tình trạng rõ ràng" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold">Căn hộ mới đăng</h2>
          <Link href="/mua" className="flex items-center gap-1 text-sm font-medium text-brand hover:underline">
            Xem tất cả <ArrowRight size={14} />
          </Link>
        </div>
        {noiBat.length === 0 ? (
          <p className="text-muted">Chưa có dữ liệu căn hộ. Vui lòng quay lại sau.</p>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {noiBat.map((l) => (
              <ListingCard key={l.id} listing={l} />
            ))}
          </div>
        )}
      </section>

      <section className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-4 py-14">
          <h2 className="text-xl font-bold">Về Vinhomes Ocean Park</h2>
          <p className="mt-3 max-w-3xl text-muted">
            Vinhomes Ocean Park là đại đô thị biển hồ trải dài từ Gia Lâm (Hà Nội) sang Văn Giang (Hưng Yên), gồm 3 phân
            khu chính: Ocean Park 1, Ocean Park 2 - The Empire và Ocean Park 3 - The Crown. Với hệ thống hồ nước lớn,
            công viên, trường liên cấp, bệnh viện và trung tâm thương mại nội khu, đây là một trong những khu đô thị
            đáng sống nhất khu vực phía Đông Hà Nội.
          </p>
          <p className="mt-4 max-w-3xl text-sm text-muted">
            Cần tư vấn thêm về căn hộ phù hợp? Liên hệ hotline <strong>{CONTACT_PHONE}</strong> hoặc Zalo{" "}
            <strong>{CONTACT_ZALO}</strong>.
          </p>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
      <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-brand/15 text-brand-dark">{icon}</div>
      <p className="text-sm font-semibold">{title}</p>
      <p className="mt-1 text-xs text-muted">{desc}</p>
    </div>
  );
}
