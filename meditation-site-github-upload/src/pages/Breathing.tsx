import { useEffect, useState } from "react";
import { SectionHeader } from "../components/SectionHeader";
import type { BreathPractice } from "../types/meditation";

const practices: BreathPractice[] = [
  {
    id: "belly",
    title: "腹式呼吸",
    description: "吸气时感受腹部展开，呼气时感受腹部回落。",
    phases: [
      { label: "吸气", seconds: 4, hint: "吸气，腹部慢慢鼓起", fromScale: 0.72, toScale: 1.12 },
      { label: "呼气", seconds: 6, hint: "呼气，腹部慢慢回落", fromScale: 1.12, toScale: 0.72 },
    ],
  },
  {
    id: "box",
    title: "方块呼吸",
    description: "四个阶段长度相同，适合想要稳定节奏时使用。",
    phases: [
      { label: "吸气", seconds: 4, hint: "吸气四拍", fromScale: 0.72, toScale: 1.08 },
      { label: "停留", seconds: 4, hint: "停留四拍", fromScale: 1.08, toScale: 1.08 },
      { label: "呼气", seconds: 4, hint: "呼气四拍", fromScale: 1.08, toScale: 0.72 },
      { label: "停留", seconds: 4, hint: "停留四拍", fromScale: 0.72, toScale: 0.72 },
    ],
  },
  {
    id: "four-seven-eight",
    title: "4-7-8 呼吸",
    description: "吸气四拍，停留七拍，呼气八拍；初次练习可放慢或减少轮数。",
    phases: [
      { label: "吸气", seconds: 4, hint: "吸气四拍", fromScale: 0.72, toScale: 1.12 },
      { label: "停留", seconds: 7, hint: "轻轻停留七拍", fromScale: 1.12, toScale: 1.12 },
      { label: "呼气", seconds: 8, hint: "呼气八拍", fromScale: 1.12, toScale: 0.72 },
    ],
  },
  {
    id: "long-exhale",
    title: "延长呼吸",
    description: "保持自然吸气，把呼气时间拉长，让节奏慢下来。",
    phases: [
      { label: "吸气", seconds: 4, hint: "吸气四拍，保持轻松", fromScale: 0.72, toScale: 1.08 },
      { label: "呼气", seconds: 8, hint: "呼气八拍，缓慢延长", fromScale: 1.08, toScale: 0.72 },
    ],
  },
  {
    id: "equal",
    title: "均衡呼吸",
    description: "吸气和呼气保持相同长度，形成简单稳定的循环。",
    phases: [
      { label: "吸气", seconds: 5, hint: "吸气五拍，匀速展开", fromScale: 0.72, toScale: 1.08 },
      { label: "呼气", seconds: 5, hint: "呼气五拍，匀速回落", fromScale: 1.08, toScale: 0.72 },
    ],
  },
];

export function Breathing() {
  const [practiceIndex, setPracticeIndex] = useState(0);
  const [breathState, setBreathState] = useState({ phaseIndex: 0, elapsed: 0 });
  const [isPaused, setIsPaused] = useState(false);
  const practice = practices[practiceIndex];
  const phases = practice.phases;
  const phase = phases[breathState.phaseIndex];
  const elapsed = breathState.elapsed;
  const progress = Math.min(elapsed / phase.seconds, 1);
  const scale = phase.fromScale + (phase.toScale - phase.fromScale) * progress;
  const remaining = Math.max(Math.ceil(phase.seconds - elapsed), 1);

  useEffect(() => {
    if (isPaused) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setBreathState((current) => {
        const currentPhase = phases[current.phaseIndex];
        const nextElapsed = current.elapsed + 0.1;

        if (nextElapsed >= currentPhase.seconds) {
          return {
            phaseIndex: (current.phaseIndex + 1) % phases.length,
            elapsed: 0,
          };
        }

        return {
          ...current,
          elapsed: nextElapsed,
        };
      });
    }, 100);

    return () => window.clearInterval(intervalId);
  }, [isPaused, phases]);

  function choosePractice(index: number) {
    setPracticeIndex(index);
    setBreathState({ phaseIndex: 0, elapsed: 0 });
    setIsPaused(false);
  }

  function restartPractice() {
    setBreathState({ phaseIndex: 0, elapsed: 0 });
    setIsPaused(false);
  }

  return (
    <div className="space-y-10">
      <SectionHeader
        eyebrow="呼吸引导"
        title="选择一种呼吸节奏"
        description="不同练习适合不同片刻；如果感到不适，可以停下并回到自然呼吸。"
      />

      <section className="grid gap-3 md:grid-cols-5">
        {practices.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => choosePractice(index)}
            className={`rounded-lg border p-4 text-left transition ${
              practice.id === item.id
                ? "border-ink bg-ink text-white dark:border-mist-50 dark:bg-mist-50 dark:text-ink"
                : "border-ink/10 bg-white/70 text-ink hover:bg-white dark:border-white/10 dark:bg-white/8 dark:text-mist-50 dark:hover:bg-white/12"
            }`}
          >
            <span className="block text-sm font-semibold">{item.title}</span>
            <span
              className={`mt-2 block text-xs leading-5 ${
                practice.id === item.id
                  ? "text-white/75 dark:text-ink/65"
                  : "text-ink/55 dark:text-mist-100/60"
              }`}
            >
              {item.description}
            </span>
          </button>
        ))}
      </section>

      <section className="grid min-h-[28rem] place-items-center rounded-lg border border-ink/10 bg-white/70 p-8 shadow-soft dark:border-white/10 dark:bg-white/8">
        <div className="text-center">
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {phases.map((item, index) => (
              <span
                key={`${item.label}-${index}`}
                className={`rounded-full px-3 py-1 text-xs ${
                  breathState.phaseIndex === index
                    ? "bg-ink text-white dark:bg-mist-50 dark:text-ink"
                    : "bg-mist-100 text-ink/60 dark:bg-white/10 dark:text-mist-100/65"
                }`}
              >
                {item.label} {item.seconds}拍
              </span>
            ))}
          </div>

          <div className="relative mx-auto grid aspect-square w-64 place-items-center rounded-full bg-mist-100 dark:bg-white/10">
            <div
              className="absolute aspect-square w-56 rounded-full border border-skyquiet/20 transition-transform duration-100 ease-linear"
              style={{ transform: `scale(${0.86 + progress * 0.14})` }}
            />
            <div
              className="absolute aspect-square w-44 rounded-full border border-clay/20 transition-transform duration-100 ease-linear"
              style={{ transform: `scale(${1.08 - progress * 0.1})` }}
            />
            <div
              className="grid aspect-square w-44 place-items-center rounded-full bg-skyquiet/35 transition-transform duration-100 ease-linear"
              style={{ transform: `scale(${scale})` }}
            >
              <div className="grid aspect-square w-28 place-items-center rounded-full bg-white/80 dark:bg-ink/60">
                <span className="text-2xl font-semibold">{phase.label}</span>
              </div>
            </div>
          </div>

          <p className="mt-8 text-lg text-ink/75 dark:text-mist-100/80">{phase.hint}</p>
          <p className="mt-2 text-sm text-ink/55 dark:text-mist-100/60">{practice.title}</p>
          <p className="mt-2 text-sm tabular-nums text-ink/50 dark:text-mist-100/55">
            {isPaused ? "已暂停" : `${remaining} 秒`}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setIsPaused((current) => !current)}
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-white transition hover:bg-ink/85 dark:bg-mist-50 dark:text-ink dark:hover:bg-mist-100"
            >
              {isPaused ? "继续" : "暂停"}
            </button>
            <button
              type="button"
              onClick={restartPractice}
              className="rounded-full border border-ink/15 px-6 py-3 text-sm font-medium text-ink transition hover:bg-white/70 dark:border-white/15 dark:text-mist-50 dark:hover:bg-white/10"
            >
              重新开始
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
