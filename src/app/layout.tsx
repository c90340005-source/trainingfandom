import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-sans",
});

const siteUrl = "https://training-fandom.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CrossFit Fandom | 혼자가 아닌 운동, 지금 시작하세요",
    template: "%s | CrossFit Fandom",
  },
  description:
    "운동, 왜 항상 시작만 하고 끝날까요? 의지가 아니라 환경의 문제입니다. 코치 + 커뮤니티 + 프로그램, 계속하게 만드는 시스템. 12년 운영 경력, 재등록률 83%. 무료 체험 신청하세요.",
  alternates: {
    canonical: siteUrl,
    languages: { ko: `${siteUrl}/` },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "CrossFit Fandom | 혼자가 아닌 운동, 지금 시작하세요",
    description:
      "코치 + 커뮤니티 + 프로그램으로 계속하게 만드는 시스템. 12년 운영, 재등록률 83%. 무료 체험 신청하세요.",
    siteName: "CrossFit Fandom",
    images: [
      {
        url: `${siteUrl}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "CrossFit Fandom - 혼자가 아닌 운동, 지금 시작하세요",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "CrossFit Fandom | 혼자가 아닌 운동, 지금 시작하세요",
    description:
      "코치 + 커뮤니티 + 프로그램으로 계속하게 만드는 시스템. 무료 체험 신청하세요.",
    images: [`${siteUrl}/og-image.png`],
  },
  keywords: [
    "크로스핏",
    "CrossFit Fandom",
    "크로스핏 팬덤",
    "크로스핏 무료체험",
    "그룹운동",
    "퍼스널트레이닝",
    "PT",
    "다이어트 프로그램",
    "피트니스",
    "운동 커뮤니티",
    "체력 향상",
    "WOD",
  ],
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  category: "fitness",
  verification: {
    other: {
      "naver-site-verification": "6f9e6aca85b29b46b6021eff42787190faf922c4",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={cn("font-sans", notoSansKR.variable)}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
