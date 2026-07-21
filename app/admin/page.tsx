import { redirect } from "next/navigation";
import Link from "next/link";
import { LogOut, Upload, Download, ExternalLink } from "lucide-react";
import { isAdminServer } from "@/lib/auth";
import { logout } from "@/lib/actions/auth";
import { getAllListings } from "@/lib/listings";

export default async function AdminPage() {
  if (!(await isAdminServer())) redirect("/admin/login");

  const listings = getAllListings();
  const banCount = listings.filter((l) => l.giaoDich === "ban").length;
  const choThueCount = listings.filter((l) => l.giaoDich === "cho_thue").length;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-xl font-bold">Quản trị dữ liệu căn hộ</h1>
        <form action={logout}>
          <button
            type="submit"
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-sm text-muted hover:border-red-400 hover:text-red-500"
          >
            <LogOut size={15} /> Đăng xuất
          </button>
        </form>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <Stat label="Tổng số căn" value={listings.length} />
        <Stat label="Đang bán" value={banCount} />
        <Stat label="Đang cho thuê" value={choThueCount} />
      </div>

      <div className="mt-8 rounded-xl border border-border bg-card p-6">
        <h2 className="font-semibold">Cập nhật dữ liệu từ Excel</h2>
        <p className="mt-1 text-sm text-muted">
          Tải file Excel danh sách căn hộ lên — hệ thống sẽ đọc và đăng thẳng lên GitHub. Website sẽ tự cập nhật sau
          khoảng 30-60 giây. File mới sẽ <strong>thay thế toàn bộ</strong> danh sách hiện tại.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link
            href="/admin/upload"
            className="flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark"
          >
            <Upload size={16} /> Tải Excel lên
          </Link>
          <a
            href="/api/admin/template"
            className="flex items-center gap-2 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold hover:border-brand"
          >
            <Download size={16} /> Tải file mẫu
          </a>
        </div>
      </div>

      <Link href="/" target="_blank" className="mt-6 flex items-center gap-1.5 text-sm text-brand hover:underline">
        Xem trang web <ExternalLink size={13} />
      </Link>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 text-center">
      <p className="text-2xl font-bold text-brand-dark">{value}</p>
      <p className="text-xs text-muted">{label}</p>
    </div>
  );
}
