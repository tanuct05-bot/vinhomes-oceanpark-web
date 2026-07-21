import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} | ${SITE_TAGLINE}`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Kênh thông tin mua bán và cho thuê căn hộ, shophouse, biệt thự, liền kề tại Vinhomes Ocean Park (Ocean Park 1, Ocean Park 2 - The Empire, Ocean Park 3 - The Crown). Cập nhật danh sách căn hộ mới liên tục.",
  keywords: [
    "Vinhomes Ocean Park",
    "mua bán căn hộ Ocean Park",
    "cho thuê căn hộ Ocean Park",
    "The Empire",
    "The Crown",
    "Ocean Park 1",
    "Ocean Park 2",
    "Ocean Park 3",
  ],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: SITE_NAME,
    title: `${SITE_NAME} | ${SITE_TAGLINE}`,
    description: "Cập nhật danh sách căn hộ bán & cho thuê mới nhất tại Vinhomes Ocean Park.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <Toaster position="top-center" />
      </body>
    </html>
  );
}
