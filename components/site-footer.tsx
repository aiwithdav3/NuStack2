export default function SiteFooter() {
  return (
    <footer className="border-t border-neutral-800">
      <div className="mx-auto grid max-w-6xl gap-4 p-6 text-xs text-neutral-400 sm:grid-cols-2">
        <p>&copy; {new Date().getFullYear()} Who Visions LLC, all rights reserved</p>
        <p className="sm:text-right">Built with Next, Tailwind, Supabase, Novu, Shadcn, MUI, R3F</p>
      </div>
    </footer>
  );
}
