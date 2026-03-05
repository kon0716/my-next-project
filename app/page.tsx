import styles from "./page.module.css";
import Link from "next/link";

const highlights = [
  {
    title: "自己紹介",
    text: "学習中の技術、専攻内容、制作課題をプロフィールページにまとめています。",
  },
  {
    title: "記事一覧",
    text: "microCMSで管理した作品記事・技術記事・日々の学びを一覧で確認できます。",
  },
  {
    title: "記事詳細",
    text: "各記事の詳細ページで内容を深掘りし、制作背景や技術ポイントを読めます。",
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.kicker}>Portfolio Entry Page</p>
        <h1 className={styles.title}>
          自分の成長と挑戦を、 ひと目で伝えるポートフォリオへ。
        </h1>
        <p className={styles.lead}>
          このサイトはインターン・アルバイト・就職活動に向けた
          自己アピール用のWebサイトです。Next.js / React / TypeScript と
          microCMS を使って構築しています。
        </p>
        <div className={styles.actions}>
          <Link className={styles.primaryButton} href="/profile">
            プロフィールを見る
          </Link>
          <Link className={styles.secondaryButton} href="/blog">
            記事一覧へ
          </Link>
        </div>
      </section>

      <section className={styles.metrics} aria-label="学習ステータス">
        <article>
          <p className={styles.metricValue}>Next.js</p>
          <p className={styles.metricLabel}>App Router</p>
        </article>
        <article>
          <p className={styles.metricValue}>TypeScript</p>
          <p className={styles.metricLabel}>Strict Type</p>
        </article>
        <article>
          <p className={styles.metricValue}>microCMS</p>
          <p className={styles.metricLabel}>Headless CMS</p>
        </article>
      </section>

      <section className={styles.grid}>
        {highlights.map((item, index) => (
          <article
            className={styles.card}
            key={item.title}
            style={{ animationDelay: `${index * 120}ms` }}
          >
            <h2>{item.title}</h2>
            <p>{item.text}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
