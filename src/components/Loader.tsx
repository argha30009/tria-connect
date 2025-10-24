import { motion } from 'framer-motion';

export function Loader() {
  return (
    <div className="w-full space-y-6">
      {/* Analytics Skeleton */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="w-full h-64 bg-card border border-border rounded-xl p-6"
      >
        <div className="h-6 w-48 bg-muted rounded animate-pulse mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-lg bg-muted/30">
                <div className="w-12 h-12 bg-muted rounded-lg animate-pulse" />
                <div className="flex-1 space-y-2">
                  <div className="h-3 bg-muted rounded animate-pulse" />
                  <div className="h-5 w-16 bg-muted rounded animate-pulse" />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center">
            <div className="w-40 h-40 rounded-full bg-muted animate-pulse" />
          </div>
        </div>
      </motion.div>

      {/* Search Bar Skeleton */}
      <div className="w-full max-w-2xl mx-auto h-14 bg-card border border-border rounded-xl animate-pulse" />

      {/* Contact Cards Skeleton */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
            className="p-6 rounded-xl bg-card border border-border"
          >
            <div className="flex items-start gap-4 mb-4">
              <div className="w-14 h-14 rounded-full bg-muted animate-pulse" />
              <div className="flex-1 space-y-2">
                <div className="h-5 bg-muted rounded animate-pulse" />
                <div className="h-4 bg-muted rounded animate-pulse w-3/4" />
              </div>
            </div>
            <div className="flex items-center gap-2 pt-4 border-t border-border">
              <div className="w-10 h-10 rounded-lg bg-muted animate-pulse" />
              <div className="w-10 h-10 rounded-lg bg-muted animate-pulse ml-auto" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
