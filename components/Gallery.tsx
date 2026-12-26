type Photo = { id: string; src: string; alt?: string };
export default function Gallery({ items }: { items: Photo[] }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4">
      {items.map((p) => (
        <figure key={p.id} className="relative aspect-square overflow-hidden rounded">
          <img src={p.src} alt={p.alt ?? "photo"} className="h-full w-full object-cover" loading="lazy" />
        </figure>
      ))}
    </div>
  );
}
