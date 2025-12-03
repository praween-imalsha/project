import { Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram, Youtube } from 'lucide-react';
import { useState } from 'react';

type Page = 'home' | 'about' | 'services' | 'blog' | 'contact';

interface HeaderProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home', href: '/' },
    { id: 'about', label: 'About Us', href: '/about' },
    { id: 'services', label: 'Services', href: '/services' },
    { id: 'blog', label: 'Blog', href: '/blog' },
    { id: 'contact', label: 'Contact', href: '/contact' }
  ] as const;

  return (
    <header className="sticky top-0 z-50">

        <div className="bg-slate-900 text-white py-3 px-6">
            <div className="max-w-7xl mx-auto flex items-center justify-between flex-wrap gap-4 text-sm">
                <div className="flex items-center gap-6 flex-wrap">
                    <div className="hidden md:flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>No 11 Athula Mawatha, Dehiwala-Mount Lavinia 10350</span>
                    </div>
                    <div className="hidden md:flex items-center gap-2">
                        <Phone className="w-4 h-4" />
                        <a href="tel:+911234567890" className="hover:text-cyan-400 transition-colors">+91 1234567890</a>
                    </div>
                    <div className="hidden md:flex items-center gap-2">
                        <Mail className="w-4 h-4" />
                        <a href="mailto:info@xyz.com" className="hover:text-cyan-400 transition-colors">info@xyz.com</a>
                    </div>
                </div>
                <div className="hidden md:flex items-center gap-4">
                    <a href="#" aria-label="Twitter" className="hover:text-cyan-400 transition-colors"><Twitter className="w-4 h-4" /></a>
                    <a href="#" aria-label="Facebook" className="hover:text-cyan-400 transition-colors"><Facebook className="w-4 h-4" /></a>
                    <a href="#" aria-label="LinkedIn" className="hover:text-cyan-400 transition-colors"><Linkedin className="w-4 h-4" /></a>
                    <a href="#" aria-label="Instagram" className="hover:text-cyan-400 transition-colors"><Instagram className="w-4 h-4" /></a>
                    <a href="#" aria-label="YouTube" className="hover:text-cyan-400 transition-colors"><Youtube className="w-4 h-4" /></a>
                </div>
            </div>
        </div>

      <nav className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between py-3 md:py-4">
            {/* Brand (subtle, left) */}
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center ring-1 ring-white/15">
                <span className="text-white font-semibold text-sm">AR</span>
              </div>
            </div>

            {/* Hamburger (mobile) */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2 rounded-lg transition-colors hover:bg-white/10"
              aria-label="Toggle Menu"
              aria-expanded={isMenuOpen}
              aria-controls="main-menu"
            >
              <div className="w-6 h-6 flex flex-col justify-center gap-1">
                <div className={`h-0.5 bg-white transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></div>
                <div className={`h-0.5 bg-white transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></div>
                <div className={`h-0.5 bg-white transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></div>
              </div>
            </button>
          </div>

          {/* Menu */}
          <div
            id="main-menu"
            className={`md:flex md:items-center md:justify-center border-t border-white/10 md:border-0 ${
              isMenuOpen ? 'block' : 'hidden md:block'
            }`}
          >
            <ul className="flex flex-col md:flex-row items-start md:items-center gap-1 md:gap-10 py-3 md:py-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                      setIsMenuOpen(false);
                    }}
                    className={`block px-3 py-2 text-base md:text-[17px] tracking-wide transition-colors border-b-2 border-transparent ${
                      currentPage === link.id
                        ? 'text-cyan-400 border-cyan-400'
                        : 'text-white hover:text-cyan-400'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
