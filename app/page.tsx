import Hero from "@/components/hero";
import AudioLab from "@/components/audio-lab";

export default function Page() {
  return (
    <section className="space-y-6">
      <Hero />
      <div className="grid gap-6 md:grid-cols-2">
        <div className="cyber-card p-6">
          <h2 className="mb-2 text-xl font-semibold">Visual engine</h2>
          <p className="text-neutral-300">Fast pipelines for photography and video with Cloudinary, sane caching, and production grade transforms.</p>
        </div>
        <div className="cyber-card p-6">
          <h2 className="mb-2 text-xl font-semibold">Audio engineering</h2>
          <p className="text-neutral-300">Waveform preview, clean playback, and room for creative effects. Ready to extend with AI tools.</p>
        </div>
      </div>
      <AudioLab src="https://www.kozco.com/tech/piano2-CoolEdit.mp3" />
    </section>
  );
}
