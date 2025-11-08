import { Instagram, Youtube, Twitch, Twitter } from "lucide-react";
const items = [
  { href: "https://instagram.com/aiwithdav3", Icon: Instagram, label: "Instagram" },
  { href: "https://youtube.com/@aiwithdav3", Icon: Youtube, label: "YouTube" },
  { href: "https://twitch.tv/aiwithdav3", Icon: Twitch, label: "Twitch" },
  { href: "https://x.com/aiwithdav3", Icon: Twitter, label: "X" }
];
export default function SocialBar() {
  return (
    <aside className="fixed left-3 top-1/3 z-40 hidden flex-col gap-3 md:flex">
      {items.map(({ href, Icon, label }) => (
        <a key={label} href={href} target="_blank" rel="noreferrer"
           aria-label={label}
           className="rounded bg-neutral-900/70 p-2 text-neutral-200 backdrop-blur hover:bg-neutral-800">
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </aside>
  );
}
