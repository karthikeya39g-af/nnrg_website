import { Search, X } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { departments } from '../../data/departments';

interface SearchBarProps {
  onClose: () => void;
}

const searchSuggestions = [
  { label: 'CSE Department', href: '/programs/cse' },
  { label: 'AI & Machine Learning', href: '/programs/cse-aiml' },
  { label: 'Placements', href: '/placements' },
  { label: 'Fee Structure', href: '/academics#fees' },
  { label: 'Contact Us', href: '/contact' },
  { label: 'Admission Process', href: '/academics#admission' },
];

export default function SearchBar({ onClose }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    inputRef.current?.focus();
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const filteredResults = query.trim()
    ? [
        ...departments
          .filter(
            (d) =>
              d.name.toLowerCase().includes(query.toLowerCase()) ||
              d.shortName.toLowerCase().includes(query.toLowerCase())
          )
          .map((d) => ({ label: d.name, href: `/programs/${d.slug}` })),
        ...searchSuggestions.filter((s) =>
          s.label.toLowerCase().includes(query.toLowerCase())
        ),
      ]
    : searchSuggestions;

  const handleSelect = (href: string) => {
    navigate(href);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm flex items-start justify-center pt-24"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="w-full max-w-xl mx-4 bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
          <Search className="w-5 h-5 text-slate-400 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search departments, courses, placements..."
            className="flex-1 text-sm text-slate-800 placeholder-slate-400 outline-none bg-transparent"
            id="search-input"
          />
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-600 transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="max-h-80 overflow-y-auto py-2">
          {filteredResults.length > 0 ? (
            filteredResults.map((item) => (
              <button
                key={item.href}
                onClick={() => handleSelect(item.href)}
                className="w-full text-left px-5 py-3 text-sm text-slate-700 hover:bg-surface-alt hover:text-accent-blue transition-colors"
              >
                {item.label}
              </button>
            ))
          ) : (
            <p className="px-5 py-8 text-sm text-slate-400 text-center">No results found for "{query}"</p>
          )}
        </div>
        <div className="px-5 py-3 bg-surface-alt border-t border-border">
          <p className="text-xs text-slate-400">
            Press <kbd className="px-1.5 py-0.5 bg-white border border-border rounded text-[10px] font-mono">ESC</kbd> to close
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
