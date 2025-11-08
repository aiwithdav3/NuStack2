import Gallery from "@/components/Gallery";
const demo = [
  { id: "1", src: "https://picsum.photos/seed/elite1/900" },
  { id: "2", src: "https://picsum.photos/seed/elite2/900" },
  { id: "3", src: "https://picsum.photos/seed/elite3/900" },
  { id: "4", src: "https://picsum.photos/seed/elite4/900" }
];
export default function GalleryPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-semibold">Gallery</h1>
      <Gallery items={demo} />
    </section>
  );
}
