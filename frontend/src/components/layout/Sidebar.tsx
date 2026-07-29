import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import { events } from '../../data/events';
import { quickLinks } from '../../data/quicklinks';

export default function Sidebar() {
  return (
    <aside className="space-y-6" id="page-sidebar">
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-primary mb-4">📅 Upcoming Events</h3>
        <div className="space-y-3">
          {events.slice(0, 3).map((event) => (
            <div key={event.title} className="p-3 rounded-xl bg-surface-alt hover:bg-surface-muted transition-colors">
              <span className="text-[10px] font-semibold text-accent-blue uppercase tracking-wider">
                {new Date(event.date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
              </span>
              <p className="text-sm font-medium text-slate-800 mt-1 line-clamp-2">{event.title}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="glass-card p-5">
        <h3 className="text-sm font-semibold text-primary mb-4">🔗 Quick Links</h3>
        <ul className="space-y-1">
          {quickLinks.slice(0, 6).map((link) => (
            <li key={link.label}>
              {link.external ? (
                <a href={link.href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-slate-600 hover:text-accent-blue py-1.5 transition-colors">
                  <ExternalLink className="w-3 h-3 flex-shrink-0" />
                  <span className="truncate">{link.label}</span>
                </a>
              ) : (
                <Link to={link.href} className="block text-sm text-slate-600 hover:text-accent-blue py-1.5 transition-colors">{link.label}</Link>
              )}
            </li>
          ))}
        </ul>
      </div>
      <div className="bg-gradient-to-br from-primary to-accent-blue rounded-2xl p-5 text-white">
        <h3 className="text-sm font-bold mb-2">🎓 Admissions Open 2026-27</h3>
        <p className="text-xs text-white/80 mb-4">Apply now for B.Tech, B.Pharm, and MBA programs.</p>
        <a href="https://www.nnrg.edu.in/admission-process.php" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-white text-primary text-sm font-semibold rounded-lg hover:bg-white/90 transition-colors">
          Apply Now <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </aside>
  );
}
