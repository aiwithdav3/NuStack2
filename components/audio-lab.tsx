"use client";
import { useEffect, useRef, useState } from "react";
import WaveSurfer from "wavesurfer.js";

export default function AudioLab({ src }: { src: string }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const waveRef = useRef<WaveSurfer | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const wavesurfer = WaveSurfer.create({
      container: containerRef.current,
      waveColor: "#7C3AED",
      progressColor: "#00E5FF",
      cursorColor: "#A3F635",
      height: 64,
      barWidth: 2
    });
    waveRef.current = wavesurfer;
    wavesurfer.on("ready", () => setReady(true));
    wavesurfer.load(src);
    return () => { wavesurfer.destroy(); };
  }, [src]);

  return (
    <div className="cyber-card p-4">
      <div ref={containerRef} className="mb-3" />
      <div className="flex gap-2">
        <button onClick={() => waveRef.current?.playPause()}
                className="rounded bg-white px-3 py-2 text-black">
          {ready ? "Play or pause" : "Loading"}
        </button>
        <button onClick={() => waveRef.current?.stop()}
                className="rounded border border-neutral-700 px-3 py-2">
          Stop
        </button>
      </div>
    </div>
  );
}
