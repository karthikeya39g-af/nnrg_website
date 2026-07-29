import { motion } from 'framer-motion';

interface PageBannerProps {
  title: string;
  subtitle?: string;
  backgroundClass?: string;
}

export default function PageBanner({ title, subtitle, backgroundClass }: PageBannerProps) {
  return (
    <section
      className={`relative overflow-hidden ${backgroundClass || 'bg-gradient-to-br from-primary via-primary-light to-accent-blue'}`}
      id="page-banner"
    >
      {/* Pattern overlay */}
      <div className="absolute inset-0 opacity-10">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3">{title}</h1>
          {subtitle && (
            <p className="text-lg text-white/75 max-w-2xl">{subtitle}</p>
          )}
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 48h1440V24c-240 24-480 24-720 0S240 0 0 24v24z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
