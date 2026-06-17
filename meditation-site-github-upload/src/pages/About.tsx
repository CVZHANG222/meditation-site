import { SectionHeader } from "../components/SectionHeader";

export function About() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="关于"
        title="为日常留一处安静"
        description="静隅冥想是一个极简的中文练习网站，提供计时、呼吸引导和简短课程入口。"
      />

      <section className="grid gap-5 md:grid-cols-2">
        <div className="rounded-lg border border-ink/10 bg-white/70 p-6 dark:border-white/10 dark:bg-white/8">
          <h2 className="text-xl font-semibold">设计原则</h2>
          <p className="mt-4 leading-7 text-ink/65 dark:text-mist-100/70">
            页面减少干扰，保留清晰的导航、柔和的色彩和稳定的交互，让练习过程保持直接。
          </p>
        </div>
        <div className="rounded-lg border border-ink/10 bg-white/70 p-6 dark:border-white/10 dark:bg-white/8">
          <h2 className="text-xl font-semibold">内容说明</h2>
          <p className="mt-4 leading-7 text-ink/65 dark:text-mist-100/70">
            本网站内容仅作为日常练习参考，不替代专业建议。你可以根据自己的节奏调整练习方式。
          </p>
        </div>
      </section>
    </div>
  );
}
