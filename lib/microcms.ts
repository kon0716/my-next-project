export type BlogPost = {
  id: string;
  title: string;
  content: string;
  eyecatch?: {
    url: string;
    width?: number;
    height?: number;
  };
  category?: {
    name: string;
  };
  publishedAt?: string;
};

type MicroCMSListResponse<T> = {
  contents: T[];
};

const SERVICE_DOMAIN = process.env.MICROCMS_SERVICE_DOMAIN;
const API_KEY = process.env.MICROCMS_API_KEY;

const isMicroCMSReady = Boolean(SERVICE_DOMAIN && API_KEY);

const fallbackPosts: BlogPost[] = [
  {
    id: "welcome-post",
    title: "ポートフォリオサイトを公開しました",
    content:
      "<p>このブログでは、制作した作品や学習メモを記録していきます。</p><p>現在は Next.js + TypeScript + microCMS 構成で運用中です。</p>",
    category: { name: "お知らせ" },
    publishedAt: "2026-03-05T00:00:00.000Z",
  },
  {
    id: "study-log-react",
    title: "React学習で意識した設計メモ",
    content:
      "<p>UIをコンポーネント分割するときは責務の境界を明確にすることが重要だと感じました。</p><p>記事詳細ページで実装例を少しずつ追記していく予定です。</p>",
    category: { name: "学習記録" },
    publishedAt: "2026-03-03T00:00:00.000Z",
  },
];

async function fetchMicroCMS<T>(endpoint: string): Promise<T> {
  if (!SERVICE_DOMAIN || !API_KEY) {
    throw new Error("microCMS environment variables are not configured.");
  }

  const response = await fetch(
    `https://${SERVICE_DOMAIN}.microcms.io/api/v1/${endpoint}`,
    {
      headers: {
        "X-MICROCMS-API-KEY": API_KEY,
      },
      next: { revalidate: 60 },
    },
  );

  if (!response.ok) {
    throw new Error(`microCMS request failed: ${response.status}`);
  }

  return (await response.json()) as T;
}

export async function getBlogList(): Promise<{
  posts: BlogPost[];
  fromCMS: boolean;
}> {
  if (!isMicroCMSReady) {
    return { posts: fallbackPosts, fromCMS: false };
  }

  const data = await fetchMicroCMS<MicroCMSListResponse<BlogPost>>("blogs");
  return { posts: data.contents, fromCMS: true };
}

export async function getBlogDetail(
  id: string,
): Promise<{ post: BlogPost | null; fromCMS: boolean }> {
  if (!isMicroCMSReady) {
    const post = fallbackPosts.find((item) => item.id === id) ?? null;
    return { post, fromCMS: false };
  }

  try {
    const post = await fetchMicroCMS<BlogPost>(`blogs/${id}`);
    return { post, fromCMS: true };
  } catch {
    return { post: null, fromCMS: true };
  }
}
