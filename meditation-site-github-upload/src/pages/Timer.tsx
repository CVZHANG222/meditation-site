import { useTimer } from "../hooks/useTimer";
import { formatTime } from "../utils/formatTime";
import { SectionHeader } from "../components/SectionHeader";

const minuteOptions = [5, 10, 15, 20];

export function Timer() {
  const timer = useTimer(10);

  return (
    <div className="space-y-10">
      <SectionHeader
        eyebrow="冥想计时器"
        title="选择一段安静时间"
        description="设置练习时长，开始后让屏幕保持简单，只关注当下的节奏。"
      />

      <section className="grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-lg border border-ink/10 bg-white/70 p-5 dark:border-white/10 dark:bg-white/8">
          <h2 className="text-lg font-semibold">时长</h2>
          <div className="mt-5 grid grid-cols-2 gap-3">
            {minuteOptions.map((minutes) => (
              <button
                key={minutes}
                type="button"
                onClick={() => timer.chooseMinutes(minutes)}
                className={`rounded-lg border px-4 py-4 text-sm transition ${
                  timer.selectedMinutes === minutes
                    ? "border-ink bg-ink text-white dark:border-mist-50 dark:bg-mist-50 dark:text-ink"
                    : "border-ink/10 bg-white/50 text-ink hover:bg-white dark:border-white/10 dark:bg-white/5 dark:text-mist-50 dark:hover:bg-white/10"
                }`}
              >
                {minutes} 分钟
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-ink/10 bg-white/70 p-8 text-center shadow-soft dark:border-white/10 dark:bg-white/8">
          <div className="mx-auto flex aspect-square max-w-xs items-center justify-center rounded-full border border-mist-200 bg-mist-50 dark:border-white/10 dark:bg-white/5">
            <span className="text-5xl font-semibold tabular-nums md:text-6xl">
              {formatTime(timer.remainingSeconds)}
            </span>
          </div>

          <p className="mt-6 text-sm text-ink/60 dark:text-mist-100/65">
            {timer.isComplete ? "本次练习已结束。" : timer.isRunning ? "正在计时" : "准备开始"}
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {timer.isRunning ? (
              <button
                type="button"
                onClick={timer.pause}
                className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white dark:bg-mist-50 dark:text-ink"
              >
                暂停
              </button>
            ) : (
              <button
                type="button"
                onClick={timer.start}
                className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white dark:bg-mist-50 dark:text-ink"
              >
                开始
              </button>
            )}
            <button
              type="button"
              onClick={timer.reset}
              className="rounded-full border border-ink/15 px-6 py-3 text-sm font-medium dark:border-white/15"
            >
              重置
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
