type NavItem = {
  title: string;
  href: string;
  children?: NavItem[];
};

type SidebarNavProps = {
  items: NavItem[];
};

export default function SidebarNav({ items }: SidebarNavProps) {
  return (
    <aside className="top-6 h-fit rounded-3xl border border-slate-200 bg-white/90 p-5 shadow-sm shadow-slate-200/70 backdrop-blur md:sticky">
      <div className="mb-4 border-b border-slate-200 pb-4">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
          Mart POS Manual
        </p>
        <h2 className="mt-2 text-lg font-semibold text-slate-950">
          Training Contents
        </h2>
      </div>

      <nav aria-label="Manual sections">
        <ul className="space-y-1.5">
          {items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="block rounded-xl px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100 hover:text-slate-950"
              >
                {item.title}
              </a>
              {item.children?.length ? (
                <ul className="ml-3 mt-1 space-y-1 border-l border-slate-200 pl-3">
                  {item.children.map((child) => (
                    <li key={child.href}>
                      <a
                        href={child.href}
                        className="block rounded-lg px-3 py-1.5 text-sm text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                      >
                        {child.title}
                      </a>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
