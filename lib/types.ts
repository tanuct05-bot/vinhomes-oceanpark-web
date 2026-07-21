export type GiaoDich = "ban" | "cho_thue";

export type LoaiHinh =
  | "Chung cư"
  | "Shophouse"
  | "Biệt thự"
  | "Liền kề"
  | "Nhà phố thương mại";

export type TinhTrang = "con_hang" | "da_giao_dich" | "tam_ngung";

export interface Listing {
  id: string;
  slug: string;
  maCan: string;
  phanKhu: string;
  loaiHinh: LoaiHinh | string;
  toaNha?: string;
  tang?: string;
  soCan?: string;
  dienTich: number;
  soPhongNgu?: number;
  soWc?: number;
  huong?: string;
  giaoDich: GiaoDich;
  gia: number;
  tinhTrang: TinhTrang;
  moTa?: string;
  hinhAnh: string[];
  lienHe?: string;
  soDienThoai?: string;
  zalo?: string;
  ngayDang: string;
}

export interface ListingRaw {
  maCan: string;
  phanKhu: string;
  loaiHinh: string;
  toaNha: string;
  tang: string;
  soCan: string;
  dienTich: number;
  soPhongNgu: number | null;
  soWc: number | null;
  huong: string;
  giaoDich: GiaoDich;
  gia: number;
  tinhTrang: TinhTrang;
  moTa: string;
  hinhAnh: string[];
  lienHe: string;
  soDienThoai: string;
  zalo: string;
}
