import { motion } from 'framer-motion';
import AppNavbar from './AppNavbar';

const PageLayout = ({ children, title, subtitle, className = '' }) => {
  return (
    <div className="min-h-screen gradient-soft">
      <AppNavbar />
      <main className={`container mx-auto px-6 py-8 pt-24 max-w-6xl ${className}`}>
        {(title || subtitle) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8"
          >
            {title && (
              <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
                {title}
              </h1>
            )}
            {subtitle && <p className="text-muted-foreground text-lg">{subtitle}</p>}
          </motion.div>
        )}
        {children}
      </main>
    </div>
  );
};

export default PageLayout;
