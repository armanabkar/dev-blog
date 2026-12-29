import Footer from "@/components/footer";
import { SITE_TITLE, SITE_URL, HOME_OG_IMAGE_URL } from "@/lib/constants";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import cn from "classnames";
import "./prism.css";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

// 🚫 SEARCH ENGINE INDEXING DISABLED
// This project is currently set to "noindex, nofollow" to prevent search engines from indexing it.
// See README.md for details on how to re-enable indexing before going live.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_TITLE} | Notizen für Webentwickler`,
  description: `Notizen & Ideen aus der Welt der Webentwicklung.`,
  openGraph: {
    images: [HOME_OG_IMAGE_URL],
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/favicon/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon/favicon-32x32.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon/favicon-16x16.png"
        />
        <link rel="manifest" href="/favicon/site.webmanifest" />
        <link
          rel="mask-icon"
          href="/favicon/safari-pinned-tab.svg"
          color="#000000"
        />
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <meta name="msapplication-TileColor" content="#000000" />
        <meta
          name="msapplication-config"
          content="/favicon/browserconfig.xml"
        />
        <meta name="theme-color" content="#000" />
      </head>
      <body className={cn(inter.className, "min-h-screen flex flex-col")}>
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
