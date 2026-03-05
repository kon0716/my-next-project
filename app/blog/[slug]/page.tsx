import type { Metadata } from "next";
import { notFound } from "next/navigation";
import styles from "./post.module.css";
import { getBlogDetail, getBlogList } from "@/lib/microcms";

type BlogDetailProps = {
  params: {
    slug: string;
  };
};

function formatDate(value?: string): string {
  if (!value) {
    return "日付未設定";
  }

  return new Date(value).toLocaleDateString("ja-JP");
}

export async function generateStaticParams() {
  const { posts } = await getBlogList();
  return posts.map((post) => ({ slug: post.id }));
}

export async function generateMetadata({
  params,
}: BlogDetailProps): Promise<Metadata> {
  const { post } = await getBlogDetail(params.slug);

  if (!post) {
    return {
      title: "記事が見つかりません",
    };
  }

  return {
    title: `${post.title} | Portfolio Hub`,
    description: `${post.title} の詳細ページです。`,
  };
}

export default async function BlogDetailPage({ params }: BlogDetailProps) {
  const { post, fromCMS } = await getBlogDetail(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <main className={styles.page}>
      <article className={styles.article}>
        <p className={styles.meta}>
          <span>{post.category?.name ?? "未分類"}</span>
          <span>{formatDate(post.publishedAt)}</span>
        </p>
        <h1>{post.title}</h1>
        {!fromCMS && (
          <p className={styles.notice}>
            microCMS未接続のためサンプル記事です。
          </p>
        )}
        <div
          className={styles.content}
          dangerouslySetInnerHTML={{ __html: post.content }}
        />
      </article>
    </main>
  );
}
