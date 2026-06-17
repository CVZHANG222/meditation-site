import type { Page } from "../types/meditation";

const navItems: Array<{ page: Page; label: string }> = [
  { page: "home", label: "首页" },
  { page: "timer", label: "计时" },
  { page: "breathing", label: "呼吸" },
  { page: "courses", label: "课程" },
  { page: "about", label: "关于" },
];

type MobileNavProps = {
  currentPage: Page;
  onNavigate: (page: Page) => void;
};

export function MobileNav({ currentPage, onNavigate }: MobileNavProps) {
  return (
    <nav
      className="fixed inset-x-3 bottom-3 z-30 grid grid-cols-5 rounded-full border border-ink/10 bg-white/90 p-1 shadow-soft backdrop-blur md:hidden dark:border-white/10 dark:bg-ink/90"
      aria-label="移动端导航"
    >
      {navItems.map((item) => (
        <button
          key={item.page}
          type="button"
          onClick={() => onNavigate(item.page)}
          className={`rounded-full px-2 py-3 text-xs transition ${
            currentPage === item.page
              ? "bg-ink text-white dark:bg-mist-50 dark:text-ink"
              : "text-ink/65 dark:text-mist-100/70"
          }`}
        >
          {item.label}
        </button>
      ))}
    </nav>
  );
}
