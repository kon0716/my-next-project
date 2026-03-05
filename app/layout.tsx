import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio Hub",
  description: "エンジニア志望者向けのポートフォリオサイト",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body>
        <header className="site-header">
          <div className="site-shell site-header-inner">
            <Link href="/" className="site-logo">
              Portfolio Hub
            </Link>
            <nav aria-label="グローバルナビゲーション">
              <ul className="site-nav-list">
                <li>
                  <Link href="/">TOP</Link>
                </li>
                <li>
                  <Link href="/profile">プロフィール</Link>
                </li>
                <li>
                  <Link href="/blog">ブログ</Link>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        <div className="site-shell">{children}</div>

        <footer className="site-footer">
          <div className="site-shell site-footer-inner">
            <p>© 2026 Portfolio Hub</p>
            <p>Built with Next.js + TypeScript + microCMS</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
