import Link from "next/link";
export default function Hero() {
  return (
    <section className="grid-on relative overflow-hidden rounded-xl cyber-card p-8">
      <h1 className="mb-2 text-4xl font-extrabold tracking-tight">
        Elite AI Stack for Visuals and Audio
      </h1>
      <p className="mb-6 text-neutral-300">
        Enterprise grade pipelines for photography, video, and sound. Cyberpunk spirit, boardroom polish.
      </p>
      <div className="flex gap-3">
        <Link href="/contact" className="rounded bg-neon-cyan px-4 py-2 font-medium text-black">Work with us</Link>
        <Link href="/gallery" className="rounded border border-neutral-700 px-4 py-2">See the gallery</Link>
      </div>
    </section>
  );
}
