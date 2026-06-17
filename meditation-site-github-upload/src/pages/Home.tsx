import type { Page } from "../types/meditation";

type HomeProps = {
  onNavigate: (page: Page) => void;
};

export function Home({ onNavigate }: HomeProps) {
  return (
    <div className="space-y-14">
      <section className="grid min-h-[calc(100vh-9rem)] items-center gap-10 py-8 md:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="mb-4 text-sm font-medium text-clay dark:text-mist-200">
            中文冥想练习空间
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight text-ink md:text-6xl dark:text-mist-50">
            静隅冥想
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-ink/65 dark:text-mist-100/70">
            留出几分钟，慢慢坐下，跟随呼吸、计时和简短课程，把注意力带回此刻。
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => onNavigate("timer")}
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-ink/85 dark:bg-mist-50 dark:text-ink dark:hover:bg-mist-100"
            >
              开始计时
            </button>
            <button
              type="button"
              onClick={() => onNavigate("breathing")}
              className="rounded-full border border-ink/15 px-6 py-3 text-sm font-medium text-ink transition hover:bg-white/70 dark:border-white/15 dark:text-mist-50 dark:hover:bg-white/10"
            >
              呼吸引导
            </button>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-sm rounded-full bg-mist-100 p-8 shadow-soft dark:bg-white/8">
          <div className="flex h-full w-full items-center justify-center rounded-full border border-white/70 bg-white/70 dark:border-white/10 dark:bg-white/10">
            <div className="text-center">
              <p className="text-sm text-ink/50 dark:text-mist-100/60">今日练习</p>
              <p className="mt-3 text-5xl font-semibold text-ink dark:text-mist-50">10</p>
              <p className="mt-2 text-sm text-ink/55 dark:text-mist-100/60">分钟安坐</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["冥想计时器", "选择 5 到 20 分钟，按自己的节奏开始。", "timer"],
          ["呼吸引导", "跟随吸气、停留、呼气的循环慢下来。", "breathing"],
          ["课程列表", "浏览适合不同时间段的静态练习内容。", "courses"],
        ].map(([title, description, page]) => (
          <button
            key={title}
            type="button"
            onClick={() => onNavigate(page as Page)}
            className="rounded-lg border border-ink/10 bg-white/70 p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft dark:border-white/10 dark:bg-white/8"
          >
            <h2 className="text-lg font-semibold">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-ink/65 dark:text-mist-100/70">
              {description}
            </p>
          </button>
        ))}
      </section>
    </div>
  );
}
