import "./globals.css";
import localFont from "next/font/local";

export const metadata = {
  title: {
    default: "iwebx — Intelligent Web & Product Design Studio",
    template: "%s | iwebx",
  },
  description:
    "iwebx builds intelligent websites, digital products, and AI-powered experiences that help businesses grow and scale.",
  keywords: [
    "iwebx",
    "web design agency",
    "website development",
    "product design",
    "AI solutions",
    "UI UX design",
    "digital studio",
    "startup website",
  ],
  authors: [{ name: "iwebx" }],
  creator: "iwebx",
  publisher: "iwebx",
  metadataBase: new URL("https://iwebx.tech"), // apna domain yaha
  openGraph: {
    title: "iwebx — Design & Technology That Scales",
    description:
      "We design and build intelligent digital products, modern websites, and AI-driven solutions for growing businesses.",
    url: "https://iwebx.tech",
    siteName: "iwebx",
    images: [
      {
        url: "/og-image.jpg", // public folder me OG image
        width: 1200,
        height: 630,
        alt: "iwebx – Intelligent Digital Products",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "iwebx — Intelligent Digital Products",
    description:
      "Modern websites, product design, and AI solutions built to scale with your business.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const dreamt = localFont({
  src: [
    { path: "./fonts/dreamt_nurmal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/dreamt_md.woff2", weight: "500", style: "normal" },
    { path: "./fonts/dreamt_bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/dreamt_black.woff2", weight: "900", style: "normal" },
    { path: "./fonts/dreamt_regular.woff2", weight: "300", style: "normal" },
  ],
  display: "swap",
});

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${dreamt.className} antialiased`}>
        <main className="bg-white text-[#0c0c0c] overflow-x-hidden">
          {children}
        </main>
      </body>
    </html>
  );
}
