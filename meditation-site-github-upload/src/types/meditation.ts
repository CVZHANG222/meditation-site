export type Page = "home" | "timer" | "breathing" | "courses" | "about";

export type AmbientSound = "none" | "music1" | "music2";

export type Course = {
  id: string;
  title: string;
  duration: string;
  level: string;
  tag: string;
  description: string;
  mediaUrl?: string;
};

export type BreathPhase = {
  label: string;
  seconds: number;
  hint: string;
  fromScale: number;
  toScale: number;
};

export type BreathPractice = {
  id: string;
  title: string;
  description: string;
  phases: BreathPhase[];
};
