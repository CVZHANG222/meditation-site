import type { AmbientSound } from "../types/meditation";

const soundOptions: Array<{ value: AmbientSound; label: string }> = [
  { value: "none", label: "静音" },
  { value: "music1", label: "舒缓音乐1" },
  { value: "music2", label: "舒缓音乐2" },
];

type BackgroundSoundToggleProps = {
  sound: AmbientSound;
  onChange: (sound: AmbientSound) => void;
};

export function BackgroundSoundToggle({ sound, onChange }: BackgroundSoundToggleProps) {
  return (
    <div
      className="inline-flex items-center rounded-full border border-ink/10 bg-white/70 p-1 text-sm text-ink shadow-sm dark:border-white/10 dark:bg-white/10 dark:text-mist-50"
      aria-label="背景音选择"
    >
      {soundOptions.map((option) => (
        <button
          key={option.value}
          type="button"
          onClick={() => onChange(option.value)}
          className={`rounded-full px-3 py-1.5 transition ${
            sound === option.value
              ? "bg-ink text-white dark:bg-mist-50 dark:text-ink"
              : "text-ink/65 hover:bg-white/70 dark:text-mist-100/70 dark:hover:bg-white/10"
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  );
}
