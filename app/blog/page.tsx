import Link from "next/link";
import styles from "./blog.module.css";
import { getBlogList } from "@/lib/microcms";

function formatDate(value?: string): string {
  if (!value) {
    return "日付未設定";
  }

  return new Date(value).toLocaleDateString("ja-JP");
}

export default async function BlogPage() {
  const { posts, fromCMS } = await getBlogList();

  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>Blog Index</p>
        <h1>記事・ブログ一覧</h1>
        <p>
          作品紹介、技術記事、日々の学びを蓄積するページです。CMSから配信された
          記事をここで一覧表示します。
        </p>
        {!fromCMS && (
          <p className={styles.notice}>
            microCMS未接続のためサンプル記事を表示中です。
          </p>
        )}
      </section>

      <section className={styles.list}>
        {posts.map((post) => (
          <article key={post.id} className={styles.card}>
            <p className={styles.meta}>
              <span>{post.category?.name ?? "未分類"}</span>
              <span>{formatDate(post.publishedAt)}</span>
            </p>
            <h2>{post.title}</h2>
            <Link href={`/blog/${post.id}`} className={styles.link}>
              詳細を読む
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
