import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

const notoSansKR = localFont({
  src: "./fonts/NotoSansKR-Variable.woff2",
  weight: "300 900",
  style: "normal",
  display: "swap",
  variable: "--font-noto-sans-kr",
});

const SITE_URL = "https://www.swing-by.net";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: "SWINGBY Production | 영상 프로덕션 스윙바이",
  description:
    "기획부터 촬영, 편집, 색보정, D.I.T까지 — 영상의 모든 여정에 동행하는 영상 프로덕션 스윙바이. CF, 뮤직비디오, 영화, 숏폼 제작.",
  keywords: [
    "영상 프로덕션",
    "영상 제작",
    "색보정",
    "컬러 그레이딩",
    "D.I.T",
    "DIT",
    "CF 제작",
    "뮤직비디오 제작",
    "숏폼 제작",
    "스윙바이",
    "SWINGBY",
  ],
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    title: "SWINGBY Production | 영상 프로덕션 스윙바이",
    description:
      "기획부터 포스트까지, 영상의 모든 여정에 동행합니다. Beyond every orbit, towards you.",
    url: SITE_URL,
    siteName: "SWINGBY Production",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "SWINGBY Production",
      },
    ],
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SWINGBY Production | 영상 프로덕션 스윙바이",
    description: "기획부터 포스트까지, 영상의 모든 여정에 동행합니다.",
    images: ["/og-image.jpg"],
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "SWINGBY Production",
  alternateName: "영상 프로덕션 스윙바이",
  url: SITE_URL,
  logo: `${SITE_URL}/apple-touch-icon.png`,
  description:
    "기획부터 촬영, 편집, 색보정, D.I.T까지 — 영상의 모든 여정에 동행하는 영상 프로덕션 스윙바이.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${outfit.variable} ${notoSansKR.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
