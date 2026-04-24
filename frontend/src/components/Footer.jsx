import { Github, Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-slate-200/60 bg-white/50 py-6 backdrop-blur-xl dark:border-slate-800/60 dark:bg-slate-950/50">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 sm:flex-row">
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Built with <Heart size={14} className="inline text-rose-500" fill="currentColor" /> for the Full Stack Engineering Challenge
        </p>
        <a
          href="https://github.com/kangkanabarman/bajaj"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-slate-500 transition-colors hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400"
        >
          <Github size={16} />
          View on GitHub
        </a>
      </div>
    </footer>
  );
};

export default Footer;

