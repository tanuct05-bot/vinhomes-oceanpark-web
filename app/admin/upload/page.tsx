import { redirect } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { isAdminServer } from "@/lib/auth";
import UploadForm from "@/components/admin/UploadForm";

export default async function AdminUploadPage() {
  if (!(await isAdminServer())) redirect("/admin/login");

  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <Link href="/admin" className="mb-6 flex items-center gap-1.5 text-sm text-muted hover:text-brand">
        <ArrowLeft size={15} /> Quay lại
      </Link>
      <h1 className="text-xl font-bold">Tải Excel lên & đăng dữ liệu</h1>
      <p className="mt-1 text-sm text-muted">
        Bước 1: chọn file Excel để xem trước. Bước 2: kiểm tra dữ liệu rồi bấm &quot;Đăng lên GitHub&quot; để cập nhật
        website.
      </p>

      <UploadForm />
    </div>
  );
}
