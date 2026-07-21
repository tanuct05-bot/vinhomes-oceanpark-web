import ExcelJS from "exceljs";
import type { GiaoDich, Listing, TinhTrang } from "@/lib/types";
import { slugify } from "@/lib/listings";

const HEADERS: { key: string; label: string; required: boolean }[] = [
  { key: "maCan", label: "Mã căn", required: true },
  { key: "phanKhu", label: "Phân khu", required: true },
  { key: "loaiHinh", label: "Loại hình", required: true },
  { key: "toaNha", label: "Toà", required: false },
  { key: "tang", label: "Tầng", required: false },
  { key: "soCan", label: "Số căn", required: false },
  { key: "dienTich", label: "Diện tích (m2)", required: true },
  { key: "soPhongNgu", label: "Số phòng ngủ", required: false },
  { key: "soWc", label: "Số WC", required: false },
  { key: "huong", label: "Hướng", required: false },
  { key: "giaoDich", label: "Giao dịch (Bán/Cho thuê)", required: true },
  { key: "gia", label: "Giá (triệu đồng)", required: true },
  { key: "tinhTrang", label: "Tình trạng (Còn hàng/Đã giao dịch/Tạm ngừng)", required: false },
  { key: "moTa", label: "Mô tả", required: false },
  { key: "hinhAnh", label: "Hình ảnh (nhiều link cách nhau bởi dấu phẩy)", required: false },
  { key: "lienHe", label: "Người liên hệ", required: false },
  { key: "soDienThoai", label: "Số điện thoại", required: false },
  { key: "zalo", label: "Zalo", required: false },
];

function normalizeHeader(value: unknown): string {
  return String(value ?? "")
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]/g, "");
}

const HEADER_ALIASES: Record<string, string[]> = {
  maCan: ["macan", "macantin", "ma"],
  phanKhu: ["phankhu", "khu"],
  loaiHinh: ["loaihinh", "loai"],
  toaNha: ["toa", "toanha"],
  tang: ["tang"],
  soCan: ["socan", "sonha"],
  dienTich: ["dientich", "dientichm2", "dientichsudung"],
  soPhongNgu: ["sophongngu", "phongngu", "pn"],
  soWc: ["sowc", "wc", "sophongwc", "sophongvesinh"],
  huong: ["huong"],
  giaoDich: ["giaodich", "giaodichbanchothue", "loaigiaodich"],
  gia: ["gia", "giatrieudong", "giaban", "giathue"],
  tinhTrang: ["tinhtrang"],
  moTa: ["mota"],
  hinhAnh: ["hinhanh", "anh", "hinhanhnhieulinkcachnhaubidauphay"],
  lienHe: ["lienhe", "nguoilienhe"],
  soDienThoai: ["sodienthoai", "dienthoai", "sdt", "phone"],
  zalo: ["zalo"],
};

function toNumber(value: unknown): number | null {
  if (typeof value === "number") return value;
  if (typeof value === "string") {
    const cleaned = value.replace(/[^\d.-]/g, "");
    if (!cleaned) return null;
    const n = parseFloat(cleaned);
    return Number.isNaN(n) ? null : n;
  }
  return null;
}

function toText(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (typeof value === "object" && "text" in (value as Record<string, unknown>)) {
    return String((value as { text: unknown }).text ?? "").trim();
  }
  if (typeof value === "object" && "result" in (value as Record<string, unknown>)) {
    return String((value as { result: unknown }).result ?? "").trim();
  }
  return String(value).trim();
}

function parseGiaoDich(raw: string): GiaoDich | null {
  const n = normalizeHeader(raw);
  if (["ban", "b"].includes(n)) return "ban";
  if (["chothue", "thue", "t"].includes(n)) return "cho_thue";
  return null;
}

function parseTinhTrang(raw: string): TinhTrang {
  const n = normalizeHeader(raw);
  if (["dagiaodich", "dathue", "daban", "hethang"].includes(n)) return "da_giao_dich";
  if (["tamngung", "ngung"].includes(n)) return "tam_ngung";
  return "con_hang";
}

export interface ParseResult {
  listings: Listing[];
  errors: string[];
}

export async function parseListingsFromBuffer(buffer: Buffer): Promise<ParseResult> {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.load(buffer as unknown as ExcelJS.Buffer);
  const sheet = workbook.worksheets[0];
  if (!sheet) {
    return { listings: [], errors: ["File Excel không có sheet dữ liệu."] };
  }

  const headerRow = sheet.getRow(1);
  const columnByKey = new Map<string, number>();
  headerRow.eachCell({ includeEmpty: false }, (cell, colNumber) => {
    const normalized = normalizeHeader(cell.value);
    for (const [key, aliases] of Object.entries(HEADER_ALIASES)) {
      if (aliases.includes(normalized)) {
        columnByKey.set(key, colNumber);
        break;
      }
    }
  });

  const missing = HEADERS.filter((h) => h.required && !columnByKey.has(h.key));
  if (missing.length > 0) {
    return {
      listings: [],
      errors: [`Thiếu cột bắt buộc: ${missing.map((m) => m.label).join(", ")}. Vui lòng tải lại file mẫu.`],
    };
  }

  const listings: Listing[] = [];
  const errors: string[] = [];
  const usedSlugs = new Set<string>();

  for (let rowNumber = 2; rowNumber <= sheet.rowCount; rowNumber++) {
    const row = sheet.getRow(rowNumber);
    if (row.cellCount === 0) continue;

    const get = (key: string) => {
      const col = columnByKey.get(key);
      return col ? row.getCell(col).value : null;
    };

    const maCan = toText(get("maCan"));
    const phanKhu = toText(get("phanKhu"));
    const loaiHinh = toText(get("loaiHinh"));
    const dienTich = toNumber(get("dienTich"));
    const giaoDichRaw = toText(get("giaoDich"));
    const gia = toNumber(get("gia"));

    const isEmptyRow = !maCan && !phanKhu && !loaiHinh && dienTich === null && gia === null;
    if (isEmptyRow) continue;

    const giaoDich = parseGiaoDich(giaoDichRaw);

    if (!maCan || !phanKhu || !loaiHinh || dienTich === null || gia === null || !giaoDich) {
      errors.push(
        `Dòng ${rowNumber}: thiếu hoặc sai dữ liệu bắt buộc (Mã căn, Phân khu, Loại hình, Diện tích, Giao dịch "Bán"/"Cho thuê", Giá).`
      );
      continue;
    }

    let slug = slugify(`${maCan}-${phanKhu}`);
    if (!slug) slug = slugify(maCan) || `can-${rowNumber}`;
    let uniqueSlug = slug;
    let dupIndex = 2;
    while (usedSlugs.has(uniqueSlug)) {
      uniqueSlug = `${slug}-${dupIndex}`;
      dupIndex += 1;
    }
    usedSlugs.add(uniqueSlug);

    const hinhAnhRaw = toText(get("hinhAnh"));
    const hinhAnh = hinhAnhRaw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    listings.push({
      id: `op-${rowNumber}-${uniqueSlug}`,
      slug: uniqueSlug,
      maCan,
      phanKhu,
      loaiHinh,
      toaNha: toText(get("toaNha")) || undefined,
      tang: toText(get("tang")) || undefined,
      soCan: toText(get("soCan")) || undefined,
      dienTich,
      soPhongNgu: toNumber(get("soPhongNgu")) ?? undefined,
      soWc: toNumber(get("soWc")) ?? undefined,
      huong: toText(get("huong")) || undefined,
      giaoDich,
      gia,
      tinhTrang: parseTinhTrang(toText(get("tinhTrang"))),
      moTa: toText(get("moTa")) || undefined,
      hinhAnh,
      lienHe: toText(get("lienHe")) || undefined,
      soDienThoai: toText(get("soDienThoai")) || undefined,
      zalo: toText(get("zalo")) || undefined,
      ngayDang: new Date().toISOString(),
    });
  }

  return { listings, errors };
}

export async function buildTemplateBuffer(): Promise<Buffer> {
  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Danh sách căn hộ");

  sheet.columns = HEADERS.map((h) => ({ header: h.label, key: h.key, width: 22 }));
  sheet.getRow(1).font = { bold: true };

  sheet.addRow({
    maCan: "S101.01",
    phanKhu: "Ocean Park 1 - Phân khu Sapphire",
    loaiHinh: "Chung cư",
    toaNha: "S1.01",
    tang: "15",
    soCan: "15",
    dienTich: 68,
    soPhongNgu: 2,
    soWc: 2,
    huong: "Đông Nam",
    giaoDich: "Bán",
    gia: 3200,
    tinhTrang: "Còn hàng",
    moTa: "Căn hộ 2 phòng ngủ view hồ trung tâm",
    hinhAnh: "https://example.com/anh1.jpg, https://example.com/anh2.jpg",
    lienHe: "Nguyễn Văn A",
    soDienThoai: "0900000000",
    zalo: "0900000000",
  });
  sheet.addRow({
    maCan: "TE-A3-1802",
    phanKhu: "Ocean Park 2 - The Empire",
    loaiHinh: "Chung cư",
    toaNha: "A3",
    tang: "18",
    soCan: "02",
    dienTich: 75,
    soPhongNgu: 2,
    soWc: 2,
    huong: "Tây Nam",
    giaoDich: "Cho thuê",
    gia: 12,
    tinhTrang: "Còn hàng",
    moTa: "Căn góc thoáng 2 mặt, view công viên",
    hinhAnh: "",
    lienHe: "Nguyễn Văn A",
    soDienThoai: "0900000000",
    zalo: "0900000000",
  });

  const arrayBuffer = await workbook.xlsx.writeBuffer();
  return Buffer.from(arrayBuffer);
}
