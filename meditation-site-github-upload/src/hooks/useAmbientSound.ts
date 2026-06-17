import { useEffect, useRef } from "react";
import type { AmbientSound } from "../types/meditation";

const trackUrls: Record<Exclude<AmbientSound, "none">, string> = {
  music1: "",
  music2: "",
};

function stopAudio(audio: HTMLAudioElement | null) {
  if (!audio) {
    return;
  }

  audio.pause();
  audio.currentTime = 0;
  audio.src = "";
  audio.load();
}

export function useAmbientSound(sound: AmbientSound) {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    stopAudio(audioRef.current);
    audioRef.current = null;

    if (sound === "none") {
      return;
    }

    const trackUrl = trackUrls[sound];
    if (!trackUrl) {
      return;
    }

    const audio = new Audio(trackUrl);
    audio.loop = true;
    audio.volume = 0.45;
    audio.preload = "auto";
    audioRef.current = audio;
    void audio.play();

    return () => {
      stopAudio(audioRef.current);
      audioRef.current = null;
    };
  }, [sound]);
}
