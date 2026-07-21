import { NextResponse } from "next/server";
import { isAdminServer } from "@/lib/auth";
import { buildTemplateBuffer } from "@/lib/excel";

export async function GET() {
  if (!(await isAdminServer())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const buffer = await buildTemplateBuffer();
  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": "attachment; filename=mau-danh-sach-can-ho.xlsx",
    },
  });
}
