import { Link } from 'react-router-dom';
import { GraduationCap, MapPin, Phone, Mail, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-primary text-white" id="site-footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">NNRG</h3>
                <p className="text-xs text-white/60">Campus Navigator</p>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">NNR Group of Institutions is approved by AICTE, affiliated to JNTUH, accredited by NAAC and NBA. Established to provide quality education in Engineering, Pharmacy, and Management.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white/90">Quick Links</h4>
            <ul className="space-y-2">
              {[{l:'About Us',h:'/about'},{l:'Programs',h:'/programs'},{l:'Placements',h:'/placements'},{l:'Facilities',h:'/facilities'},{l:'Contact',h:'/contact'},{l:'Gallery',h:'/gallery'}].map(i=>(
                <li key={i.h}><Link to={i.h} className="text-sm text-white/60 hover:text-white transition-colors">{i.l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white/90">Programs</h4>
            <ul className="space-y-2">
              {[{l:'CSE',h:'/programs/cse'},{l:'CSE (AI&ML)',h:'/programs/cse-aiml'},{l:'CSE (DS)',h:'/programs/cse-ds'},{l:'ECE',h:'/programs/ece'},{l:'Mechanical',h:'/programs/mechanical'},{l:'B.Pharm',h:'/programs/pharmacy'},{l:'MBA',h:'/programs/mba'}].map(i=>(
                <li key={i.h}><Link to={i.h} className="text-sm text-white/60 hover:text-white transition-colors">{i.l}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-white/90">Contact Info</h4>
            <div className="space-y-3">
              <div className="flex gap-3"><MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-accent-sky" /><p className="text-sm text-white/70">Narasaraopet, Palnadu Dist., Andhra Pradesh - 522601</p></div>
              <div className="flex gap-3"><Phone className="w-4 h-4 flex-shrink-0 text-accent-sky" /><p className="text-sm text-white/70">+91 8647-252366</p></div>
              <div className="flex gap-3"><Mail className="w-4 h-4 flex-shrink-0 text-accent-sky" /><p className="text-sm text-white/70">info@nnrg.edu.in</p></div>
            </div>
            <div className="mt-4 flex gap-2">
              <a href="https://www.nnrg.edu.in" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 rounded-lg text-xs font-medium transition-colors">
                Official Website <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">© 2026 NNR Group of Institutions. All rights reserved.</p>
          <div className="flex items-center gap-4 text-xs text-white/40">
            <span>AICTE Approved</span><span>•</span><span>JNTUH Affiliated</span><span>•</span><span>NAAC Accredited</span><span>•</span><span>NBA Accredited</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
