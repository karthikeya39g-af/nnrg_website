import { Link } from 'react-router-dom';
import { Search, Bell, GraduationCap } from 'lucide-react';
import { useState } from 'react';
import SearchBar from './SearchBar';

export default function Header() {
  const [showSearch, setShowSearch] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group" id="header-logo">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent-blue rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div className="hidden sm:block">
                <h1 className="text-lg font-bold text-primary leading-tight">NNRG</h1>
                <p className="text-[10px] text-slate-500 font-medium tracking-wide">Campus Navigator</p>
              </div>
            </Link>

            {/* Center - Tagline (hidden on mobile) */}
            <div className="hidden lg:flex items-center">
              <span className="text-xs text-slate-400 font-medium tracking-wider uppercase">
                NNR Group of Institutions, Hyderabad
              </span>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowSearch(true)}
                className="p-2.5 text-slate-500 hover:text-primary hover:bg-slate-50 rounded-xl transition-all"
                id="search-toggle"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              <button
                className="p-2.5 text-slate-500 hover:text-primary hover:bg-slate-50 rounded-xl transition-all relative"
                id="notifications-btn"
                aria-label="Notifications"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-blue rounded-full" />
              </button>
              <a
                href="https://nnrg.beessoftware.cloud/CloudilyaUnited"
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex btn-primary text-sm py-2 px-4"
                id="erp-login-btn"
              >
                ERP Login
              </a>
            </div>
          </div>
        </div>
      </header>

      {showSearch && <SearchBar onClose={() => setShowSearch(false)} />}
    </>
  );
}
