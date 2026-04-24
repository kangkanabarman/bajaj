import { Network, Moon, Sun } from "lucide-react";

const Navbar = ({ isDark, toggleDark }) => {
  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/60 bg-white/70 backdrop-blur-2xl dark:border-slate-800/60 dark:bg-slate-950/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-glow">
            <Network size={20} strokeWidth={2.5} />
          </div>
          <div>
            <h1 className="text-lg font-bold leading-tight tracking-tight">Hierarchy Visualizer</h1>
            <p className="text-[10px] font-medium uppercase tracking-widest text-slate-500 dark:text-slate-400">
              Full Stack Challenge
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={toggleDark}
          className="btn-secondary !px-3 !py-2"
          aria-label="Toggle dark mode"
        >
          {isDark ? <Sun size={16} /> : <Moon size={16} />}
          <span className="hidden sm:inline">{isDark ? "Light" : "Dark"}</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

