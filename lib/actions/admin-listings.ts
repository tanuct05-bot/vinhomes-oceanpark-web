"use server";

import { isAdminServer } from "@/lib/auth";
import { parseListingsFromBuffer } from "@/lib/excel";
import { publishListingsToGitHub } from "@/lib/github-publish";
import type { Listing } from "@/lib/types";

export interface PreviewState {
  listings: Listing[];
  errors: string[];
  fileName?: string;
  status: "idle" | "error";
}

export async function previewExcelUpload(_prev: PreviewState, formData: FormData): Promise<PreviewState> {
  if (!(await isAdminServer())) {
    return { listings: [], errors: ["Phiên đăng nhập đã hết hạn."], status: "error" };
  }

  const file = formData.get("file");
  if (!(file instanceof File) || file.size === 0) {
    return { listings: [], errors: ["Vui lòng chọn 1 file Excel (.xlsx)."], status: "error" };
  }

  const arrayBuffer = await file.arrayBuffer();
  const { listings, errors } = await parseListingsFromBuffer(Buffer.from(arrayBuffer));

  if (listings.length === 0 && errors.length === 0) {
    errors.push("File không có dòng dữ liệu nào hợp lệ.");
  }

  return { listings, errors, fileName: file.name, status: errors.length > 0 && listings.length === 0 ? "error" : "idle" };
}

export interface PublishState {
  status: "idle" | "success" | "error";
  message?: string;
}

export async function publishListings(_prev: PublishState, formData: FormData): Promise<PublishState> {
  if (!(await isAdminServer())) {
    return { status: "error", message: "Phiên đăng nhập đã hết hạn." };
  }

  const raw = String(formData.get("listingsJson") ?? "");
  let listings: Listing[];
  try {
    listings = JSON.parse(raw);
  } catch {
    return { status: "error", message: "Dữ liệu xem trước không hợp lệ, vui lòng tải lại file." };
  }

  if (!Array.isArray(listings) || listings.length === 0) {
    return { status: "error", message: "Không có căn hộ nào để đăng." };
  }

  try {
    await publishListingsToGitHub(JSON.stringify(listings, null, 2) + "\n");
  } catch (err) {
    return { status: "error", message: err instanceof Error ? err.message : "Lỗi không xác định khi đăng lên GitHub." };
  }

  return { status: "success", message: `Đã đăng ${listings.length} căn hộ lên GitHub. Website sẽ tự cập nhật sau khoảng 30-60 giây.` };
}
