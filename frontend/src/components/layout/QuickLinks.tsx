import { Link } from 'react-router-dom';
import { quickLinks } from '../../data/quicklinks';
import { ExternalLink, Link2 } from 'lucide-react';

export default function QuickLinks() {
  return (
    <div className="glass-card p-5" id="quick-links">
      <h3 className="flex items-center gap-2 text-sm font-semibold text-primary mb-4">
        <Link2 className="w-4 h-4" />
        Quick Links
      </h3>
      <ul className="space-y-1.5">
        {quickLinks.slice(0, 8).map((link) => (
          <li key={link.label}>
            {link.external ? (
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between text-sm text-slate-600 hover:text-accent-blue py-1.5 px-2 rounded-lg hover:bg-surface-alt transition-all group"
              >
                <span className="truncate">{link.label}</span>
                <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
              </a>
            ) : (
              <Link
                to={link.href}
                className="block text-sm text-slate-600 hover:text-accent-blue py-1.5 px-2 rounded-lg hover:bg-surface-alt transition-all"
              >
                {link.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
