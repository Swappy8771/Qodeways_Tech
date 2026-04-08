import { useState } from 'react';
import { Link } from 'react-router-dom';

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Services', to: '/services' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Contact Us', to: '/contact' },
  { label: 'About Us', to: '/about' },
];

const socialLinks = [
  {
    label: 'Facebook',
    path: 'M13.5 9H16V6h-2.5C10.9 6 10 7.6 10 9.7V12H8v3h2v6h3v-6h2.2l.6-3H13v-2.1c0-.6.2-.9.5-.9z',
  },
  {
    label: 'X',
    path: 'M5 4h3.6l4 5.4L17.3 4H20l-6 7.3L20.6 20H17l-4.5-6-4.7 6H5.3l6.4-8.1L5 4z',
  },
  {
    label: 'Pinterest',
    path:
      'M12 3a9 9 0 0 0-3.3 17.3l.7-2.6c-.4-.8-.6-1.8-.4-2.8l1-3.9c.3-1.2-.2-2.1-1.2-2.1-1 0-1.8 1-1.8 2.4 0 .9.3 1.5.3 1.5l-1.2 5a9 9 0 1 0 6-17.8zm1.8 11.1c-.5 1.9-1.6 3.5-3.1 3.5-.8 0-1.4-.5-1.2-1.3l.7-2.9c.3.5 1 .9 1.7.9 2.3 0 3.6-2.1 3.6-4.5 0-2-1.7-3.4-4-3.4-2.9 0-4.6 2-4.6 4.1 0 1 .4 2 1.1 2.3l-.4 1.5c-1.4-.4-2.2-1.9-2.2-3.6 0-2.9 2.3-5.6 6.6-5.6 3.4 0 5.9 2.4 5.9 5.4 0 3.1-1.7 5.5-4.3 5.5-1 0-1.9-.5-2.2-1.1l-.3 1.1z',
  },
  {
    label: 'LinkedIn',
    path:
      'M6.5 8.5h-3v10h3v-10zM5 5.5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM20.5 13c0-2.7-1.4-4.1-3.5-4.1-1.6 0-2.3.9-2.7 1.6v-1.4h-3v10h3v-5.6c0-1.5.3-3 2.1-3 1.8 0 1.8 1.7 1.8 3.1v5.5h3.3V13z',
  },
  {
    label: 'Dribbble',
    path:
      'M12 3a9 9 0 1 0 9 9 9 9 0 0 0-9-9zm5.7 5.2a7.4 7.4 0 0 1 1.5 4.5 13.1 13.1 0 0 0-5-.2c-.1-.3-.2-.5-.3-.8a16.1 16.1 0 0 0 3.8-3.5zm-1.5-1.5a14.2 14.2 0 0 1-3.4 3.2 29.2 29.2 0 0 0-2.3-3.9 7.4 7.4 0 0 1 5.7.7zM8.7 6.7a31.2 31.2 0 0 1 2.4 4.1 13.9 13.9 0 0 1-5.7.8 7.5 7.5 0 0 1 3.3-4.9zM5.2 13.2h.3a16.6 16.6 0 0 0 6.2-1c.1.2.2.5.3.7a10.6 10.6 0 0 0-4.5 4.8 7.5 7.5 0 0 1-2.3-4.5zM12 19.5a7.5 7.5 0 0 1-2.7-.5 8.6 8.6 0 0 1 4.2-4.4 25.1 25.1 0 0 1 1.1 3.9 7.4 7.4 0 0 1-2.6 1zM16.9 17.2a27.4 27.4 0 0 0-1-3.5 12.2 12.2 0 0 1 4.2.3 7.6 7.6 0 0 1-3.2 3.2z',
  },
];

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-slate-800 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link className="flex items-center gap-3" to="/">
          <span className="relative grid h-11 w-11 place-items-center rounded-full bg-slate-900 ring-1 ring-slate-700">
            <span className="absolute inset-0 rounded-full bg-[conic-gradient(from_220deg,#20b8ff,#2f7dff,#7a2dff,#c015ff,#20b8ff)] opacity-95 blur-[1px]" />
            <span className="relative z-10 text-lg font-semibold tracking-tight text-white">Q</span>
          </span>
          <span className="hidden text-base font-semibold tracking-wide text-transparent sm:inline bg-gradient-to-r from-fuchsia-400 via-fuchsia-500 to-violet-400 bg-clip-text">
            Qodeways Technology
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-xs font-semibold uppercase tracking-[0.2em] text-slate-100 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.label}
              className="relative pb-1 text-slate-100 transition-colors hover:text-white after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-cyan-400 after:via-violet-400 after:to-pink-400 after:transition-all after:duration-300 hover:after:w-full"
              to={item.to}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <div className="flex items-center gap-3 text-slate-200">
            {socialLinks.map((link) => (
              <a key={link.label} className="transition hover:text-white" href="#" aria-label={link.label}>
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d={link.path} />
                </svg>
              </a>
            ))}
          </div>
          <button className="rounded border border-slate-600 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-100 transition hover:border-white hover:text-white">
            Call
          </button>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded border border-slate-700 text-slate-100 transition hover:border-white lg:hidden"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span className="sr-only">Open menu</span>
          <div className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-slate-100" />
            <span className="block h-0.5 w-5 bg-slate-100" />
            <span className="block h-0.5 w-5 bg-slate-100" />
          </div>
        </button>
      </div>

      <div className={`border-t border-slate-800 lg:hidden ${menuOpen ? 'block' : 'hidden'}`}>
        <nav className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm font-semibold uppercase tracking-[0.18em]">
          {navItems.map((item) => (
            <Link
              key={item.label}
              className="relative pb-1 text-slate-100 transition-colors hover:text-white after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-gradient-to-r after:from-cyan-400 after:via-violet-400 after:to-pink-400 after:transition-all after:duration-300 hover:after:w-full"
              to={item.to}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="flex items-center gap-3 text-slate-200">
            {socialLinks.map((link) => (
              <a key={link.label} className="transition hover:text-white" href="#" aria-label={link.label}>
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current">
                  <path d={link.path} />
                </svg>
              </a>
            ))}
          </div>
          <button className="w-full rounded border border-slate-600 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-100 transition hover:border-white hover:text-white sm:w-auto">
            Call
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
