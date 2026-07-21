"use client";

import { useActionState, useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { FileSpreadsheet, UploadCloud, CheckCircle2, AlertTriangle } from "lucide-react";
import { previewExcelUpload, publishListings, type PreviewState, type PublishState } from "@/lib/actions/admin-listings";
import { formatGia } from "@/lib/listings";

const initialPreview: PreviewState = { listings: [], errors: [], status: "idle" };
const initialPublish: PublishState = { status: "idle" };

export default function UploadForm() {
  const [previewState, previewAction, isPreviewPending] = useActionState(previewExcelUpload, initialPreview);
  const [publishState, publishAction, isPublishPending] = useActionState(publishListings, initialPublish);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (previewState.status === "error" && previewState.errors.length > 0) {
      toast.error(previewState.errors[0]);
    }
  }, [previewState]);

  useEffect(() => {
    if (publishState.status === "success") toast.success(publishState.message ?? "Đã đăng thành công.");
    if (publishState.status === "error") toast.error(publishState.message ?? "Có lỗi xảy ra.");
  }, [publishState]);

  return (
    <div className="mt-6 flex flex-col gap-6">
      <form ref={formRef} action={previewAction} className="rounded-xl border border-dashed border-border bg-card p-6">
        <label className="flex cursor-pointer flex-col items-center gap-2 text-center">
          <UploadCloud size={28} className="text-brand" />
          <span className="text-sm font-medium">Chọn file Excel (.xlsx)</span>
          <span className="text-xs text-muted">Dùng đúng cấu trúc cột như file mẫu</span>
          <input
            type="file"
            name="file"
            accept=".xlsx"
            required
            className="hidden"
            onChange={() => formRef.current?.requestSubmit()}
          />
        </label>
        {isPreviewPending && <p className="mt-3 text-center text-sm text-brand">Đang đọc file...</p>}
      </form>

      {previewState.errors.length > 0 && (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-800">
          <p className="mb-1 flex items-center gap-1.5 font-medium">
            <AlertTriangle size={15} /> {previewState.errors.length} dòng có vấn đề (đã bỏ qua):
          </p>
          <ul className="ml-5 list-disc space-y-0.5">
            {previewState.errors.slice(0, 10).map((e, i) => (
              <li key={i}>{e}</li>
            ))}
          </ul>
        </div>
      )}

      {previewState.listings.length > 0 && (
        <div className="rounded-xl border border-border bg-card p-4">
          <p className="mb-3 flex items-center gap-1.5 text-sm font-medium">
            <FileSpreadsheet size={16} className="text-brand" />
            {previewState.fileName} — {previewState.listings.length} căn hợp lệ, sẵn sàng đăng
          </p>

          <div className="max-h-80 overflow-auto rounded-lg border border-border">
            <table className="w-full text-left text-xs">
              <thead className="sticky top-0 bg-background">
                <tr className="border-b border-border">
                  <th className="p-2">Mã căn</th>
                  <th className="p-2">Phân khu</th>
                  <th className="p-2">Loại hình</th>
                  <th className="p-2">DT (m²)</th>
                  <th className="p-2">Giao dịch</th>
                  <th className="p-2">Giá</th>
                </tr>
              </thead>
              <tbody>
                {previewState.listings.map((l) => (
                  <tr key={l.id} className="border-b border-border last:border-0">
                    <td className="p-2 font-medium">{l.maCan}</td>
                    <td className="p-2">{l.phanKhu}</td>
                    <td className="p-2">{l.loaiHinh}</td>
                    <td className="p-2">{l.dienTich}</td>
                    <td className="p-2">{l.giaoDich === "ban" ? "Bán" : "Cho thuê"}</td>
                    <td className="p-2">{formatGia(l.gia, l.giaoDich)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <form action={publishAction} className="mt-4">
            <input type="hidden" name="listingsJson" value={JSON.stringify(previewState.listings)} />
            <p className="mb-3 text-xs text-muted">
              Danh sách này sẽ <strong>thay thế toàn bộ</strong> dữ liệu hiện tại trên website.
            </p>
            <button
              type="submit"
              disabled={isPublishPending}
              className="flex items-center gap-2 rounded-lg bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark disabled:opacity-60"
            >
              <CheckCircle2 size={16} />
              {isPublishPending ? "Đang đăng lên GitHub..." : "Đăng lên GitHub"}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
