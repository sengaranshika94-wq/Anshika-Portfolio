import { useEffect, useRef, useState } from "react";
import { getAudioContext } from "@/lib/sound-engine";

const rainUrl = "/sounds/window-rain.wav";
let rainBuffer: Promise<AudioBuffer> | undefined;

function loadRain(context: AudioContext) {
  rainBuffer ??= fetch(rainUrl, { signal: AbortSignal.timeout?.(12000) })
    .then(response => {
      if (!response.ok) throw new Error("Could not load rain");
      return response.arrayBuffer();
    })
    .then(bytes => context.decodeAudioData(bytes))
    .catch(error => {
      rainBuffer = undefined;
      throw error;
    });
  return rainBuffer;
}

type Loop = { source: AudioBufferSourceNode; gain: GainNode };

export function useRainSound() {
  const [needsRetry, setNeedsRetry] = useState(false);
  const loop = useRef<Loop | null>(null);
  const player = useRef<HTMLAudioElement | null>(null);
  const volume = useRef(0);
  const attempt = useRef(0);

  useEffect(() => () => {
    attempt.current++;
    player.current?.pause();
    player.current = null;
    loop.current?.source.stop();
    loop.current = null;
  }, []);

  async function updateRain(opening: number, commit = true) {
    volume.current = opening * 0.006;
    const current = loop.current;
    if (player.current) player.current.volume = volume.current;
    if (current) {
      const { gain, source } = current;
      gain.gain.setTargetAtTime(volume.current, source.context.currentTime, 0.045);
    }
    // A touch drag can change the volume, but only release can unlock playback.
    if (!commit) return;
    const id = ++attempt.current;
    setNeedsRetry(false);
    if (!opening) {
      player.current?.pause();
      if (current) {
        current.source.stop(current.source.context.currentTime + 0.24);
        loop.current = null;
      }
      return;
    }

    try {
      // Some mobile browsers support the audio element but have no Web Audio API.
      if (typeof AudioContext === "undefined") {
        const audio = player.current ??= new Audio(rainUrl);
        audio.loop = true;
        audio.volume = volume.current;
        if (audio.error) audio.load();
        if (audio.paused) await audio.play();
        return;
      }
      const context = getAudioContext();
      // Call resume synchronously within the user gesture, before fetching the WAV.
      if (context.state !== "running") {
        // Some browsers leave resume pending until another user gesture.
        const timeout = window.setTimeout(() => {
          if (attempt.current === id) {
            attempt.current++;
            setNeedsRetry(true);
          }
        }, 3000);
        try {
          await context.resume();
        } finally {
          window.clearTimeout(timeout);
        }
      }
      if (id !== attempt.current || current?.source.context === context) return;

      let buffer: AudioBuffer;
      try {
        buffer = await loadRain(context);
      } catch {
        // Retry a dropped download once, only while this opening is still active.
        if (id !== attempt.current) return;
        buffer = await loadRain(context);
      }
      if (id !== attempt.current) return;

      const source = context.createBufferSource();
      const gain = context.createGain();
      source.buffer = buffer;
      source.loop = true;
      gain.gain.value = 0;
      source.connect(gain).connect(context.destination);
      source.onended = () => {
        source.disconnect();
        gain.disconnect();
      };
      source.start();
      gain.gain.setTargetAtTime(volume.current, context.currentTime, 0.045);
      loop.current = { source, gain };
    } catch {
      if (id === attempt.current) setNeedsRetry(true);
    }
  }

  return { updateRain, needsRetry };
}
