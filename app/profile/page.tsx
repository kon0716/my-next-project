import styles from "./profile.module.css";

const skills = ["Python", "SQL", "JavaScript", "HTML"];
const interests = [
  "ホワイトハッカー専攻",
  "Webサイト作成",
  "Webセキュリティ基礎",
  "脆弱性への理解",
  "安全な実装の学習",
];

export default function ProfilePage() {
  return (
    <main className={styles.page}>
      <section className={styles.hero}>
        <p className={styles.eyebrow}>Profile</p>
        <h1>自己紹介・学習内容・制作課題</h1>
        <p>
          専門学校1年生として、Web開発とセキュリティの基礎を学習中です。
          現在できることと、これから伸ばしたい領域を正直に記録しています。
        </p>
      </section>

      <section className={styles.card}>
        <h2>自己紹介</h2>
        <p>
          永井心です。専門学生1年で、ホワイトハッカー専攻に取り組んでいます。
          まだ初心者レベルですが、Python、SQL、JavaScript、HTMLを使って
          Webサイト作成を含む基礎的な実装と学習記録を積み重ねています。
        </p>
      </section>

      <section className={styles.card}>
        <h2>学習している内容</h2>
        <ul className={styles.tagList}>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>

      <section className={styles.card}>
        <h2>専攻・関心領域</h2>
        <ul className={styles.bulletList}>
          {interests.map((interest) => (
            <li key={interest}>{interest}</li>
          ))}
        </ul>
      </section>

      <section className={styles.card}>
        <h2>制作した課題</h2>
        <p>
          まずは小さな課題制作を通して、基本的なコーディング力を伸ばしている
          段階です。今後はセキュリティを意識したWebアプリ開発にも挑戦していく
          予定です。
        </p>
      </section>

      <section className={styles.card}>
        <h2>これからやってみたいこと</h2>
        <p>
          今後は、Webサイト制作だけでなくアプリ開発にも挑戦したいと考えて
          います。まずはログイン機能やデータ保存を含むシンプルなアプリを作り、
          設計から実装まで一連の流れを経験していきたいです。
        </p>
      </section>

      <section className={styles.card}>
        <h2>趣味・気分転換</h2>
        <p>
          学習の合間は、ゲームをしたり音楽を聴いたりして気分転換しています。
          また、掃除をして作業環境を整えることもリフレッシュ方法のひとつです。
          集中力を切らさず継続するために、オンとオフの切り替えを意識しています。
        </p>
      </section>
    </main>
  );
}
