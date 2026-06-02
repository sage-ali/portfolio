import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-8 mt-24">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
        <span className="font-medium text-zinc-400">
          Sage<span className="text-teal-400">/</span>
        </span>
        <span>Built with Next.js · {new Date().getFullYear()}</span>
        <Link
          href="https://github.com/sage-ali"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-colors duration-200"
        >
          github.com/sage-ali
        </Link>
      </div>
    </footer>
  );
}
