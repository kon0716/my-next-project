import styles from "./page.module.css";
import Link from "next/link";

const highlights = [
  {
    title: "自己紹介",
    text: "現在の学習状況や専攻内容を、正直に分かりやすくまとめています。",
  },
  {
    title: "記事一覧",
    text: "日々の学び、気づき、つまずきの記録を一覧で読めます。",
  },
  {
    title: "記事詳細",
    text: "1つのテーマを丁寧に振り返り、次に活かすためのメモを残しています。",
  },
];

export default function Home() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.kicker}>Student Portfolio</p>
        <h1 className={styles.title}>学習のHistoryと、これからの挑戦。</h1>
        <p className={styles.lead}>
          専門学生1年として、今できることと、これから伸ばしたいことを
          一歩ずつ記録しています。小さな積み重ねを、継続して形にしていきます。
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
          <p className={styles.metricValue}>基礎学習</p>
          <p className={styles.metricLabel}>Python / SQL / JavaScript / HTML</p>
        </article>
        <article>
          <p className={styles.metricValue}>継続更新</p>
          <p className={styles.metricLabel}>毎週の学習ログを記録</p>
        </article>
        <article>
          <p className={styles.metricValue}>実践重視</p>
          <p className={styles.metricLabel}>小さな課題制作に挑戦</p>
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
