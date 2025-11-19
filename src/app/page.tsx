import Link from "next/link";
import styles from "./page.module.css";

const lessons = [
  {
    title: "clip-path",
    href: "/clip-path",
    summary: "实验不同的裁剪形状，制作创意遮罩。",
  },
  {
    title: "3DBanner",
    href: "/3d-banner",
    summary: "用透视与渐变尝试 3D 视觉横幅效果。",
  },
];

export default function Home() {
  return (
    <section className={styles.hero}>
      <div className={styles.intro}>
        <p className={styles.kicker}>CSS 学习场</p>
        <h1>聚焦高级 CSS 特效</h1>
        <p className={styles.lead}>
          选择菜单中的练习主题，逐步拆解 clip-path、3D Banner 等视觉效果。
          页面先留白，方便你直接开始动手编码与调试。
        </p>
      </div>
      <div className={styles.lessonGrid}>
        {lessons.map((lesson) => (
          <Link key={lesson.href} href={lesson.href} className={styles.lesson}>
            <span className={styles.lessonLabel}>练习</span>
            <p className={styles.lessonTitle}>{lesson.title}</p>
            <p className={styles.lessonSummary}>{lesson.summary}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
