import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X } from 'lucide-react';
import { mainNavigation } from '../../data/navigation';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const location = useLocation();

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    return location.pathname.startsWith(href);
  };

  return (
    <nav className="bg-primary sticky top-16 z-40 shadow-nav" id="main-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center h-12 gap-1">
          {mainNavigation.map((item) => (
            <div
              key={item.label}
              className="relative"
              onMouseEnter={() => item.children && setActiveDropdown(item.label)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <Link
                to={item.href}
                className={`nav-link flex items-center gap-1 px-3 py-1.5 rounded-md ${
                  isActive(item.href) ? 'text-white bg-white/10' : ''
                }`}
              >
                {item.label}
                {item.children && <ChevronDown className="w-3.5 h-3.5" />}
              </Link>

              {/* Dropdown */}
              <AnimatePresence>
                {item.children && activeDropdown === item.label && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 mt-0 w-64 bg-white rounded-xl shadow-lg border border-border overflow-hidden z-50"
                  >
                    <div className="py-2">
                      {item.children.map((child) => (
                        <div key={child.label}>
                          {child.children ? (
                            <div className="px-1">
                              <p className="px-3 py-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                                {child.label}
                              </p>
                              {child.children.map((grandChild) => (
                                <Link
                                  key={grandChild.label}
                                  to={grandChild.href}
                                  className="block px-3 py-2 text-sm text-slate-700 hover:bg-surface-alt hover:text-accent-blue rounded-lg mx-1 transition-colors"
                                >
                                  {grandChild.label}
                                </Link>
                              ))}
                            </div>
                          ) : (
                            <Link
                              to={child.href}
                              className="block px-4 py-2 text-sm text-slate-700 hover:bg-surface-alt hover:text-accent-blue transition-colors"
                            >
                              {child.label}
                            </Link>
                          )}
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Mobile Hamburger */}
        <div className="lg:hidden flex items-center h-12">
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="text-white p-2 rounded-lg hover:bg-white/10 transition-colors"
            id="mobile-menu-toggle"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          <span className="text-white/80 text-sm ml-3 font-medium">Menu</span>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-primary-dark border-t border-white/10 overflow-hidden"
          >
            <div className="max-w-7xl mx-auto px-4 py-4 space-y-1 max-h-[70vh] overflow-y-auto scrollbar-hide">
              {mainNavigation.map((item) => (
                <div key={item.label}>
                  <Link
                    to={item.href}
                    onClick={() => !item.children && setMobileOpen(false)}
                    className={`block px-4 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                      isActive(item.href)
                        ? 'text-white bg-white/10'
                        : 'text-white/80 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <div className="ml-4 mt-1 space-y-0.5">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.href}
                          onClick={() => setMobileOpen(false)}
                          className="block px-4 py-2 text-xs text-white/60 hover:text-white transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
