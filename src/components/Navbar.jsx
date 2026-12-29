import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_SECTIONS } from '../data/portfolioData';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');

  const handleNavClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[var(--paper)]/95 backdrop-blur-xs">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-8">
        <div className="flex items-center justify-between border-b border-[var(--rule-strong)] py-3.5">
          <a
            href="#home"
            onClick={() => handleNavClick('home')}
            className="font-display text-lg font-bold tracking-tight text-[var(--ink)] uppercase no-underline transition-opacity duration-300 hover:opacity-75 sm:text-xl"
          >
            SWATHI M
          </a>

          <nav aria-label="Primary Navigation" className="hidden items-center gap-5 xl:gap-7 lg:flex">
            {NAV_SECTIONS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  data-active={isActive}
                  className={`nav-link-editorial pb-0.5 font-nav text-xs font-semibold tracking-[0.06em] uppercase ${
                    isActive
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="btn-editorial inline-flex items-center gap-1.5 border border-[var(--rule-strong)] bg-[var(--paper-alt)] px-2.5 py-1 font-nav text-xs font-semibold tracking-wider text-[var(--ink)] uppercase transition-colors duration-300 hover:bg-[var(--ink)] hover:text-[var(--paper-alt)] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            <span className="btn-label">{menuOpen ? 'Close' : 'Menu'}</span>
          </button>
        </div>

        {menuOpen && (
          <nav
            id="mobile-nav-menu"
            aria-label="Mobile Navigation"
            className="border-b border-[var(--rule-strong)] bg-[var(--paper)] py-2 lg:hidden"
          >
            <ul className="divide-y divide-[var(--rule-soft)]">
              {NAV_SECTIONS.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => handleNavClick(item.id)}
                      className={`block py-2.5 font-nav text-xs font-semibold tracking-wider uppercase transition-colors duration-300 ${
                        isActive ? 'text-[var(--ink)] underline underline-offset-4' : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
