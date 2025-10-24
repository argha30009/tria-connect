import { motion } from 'framer-motion';
import { HiUsers, HiStar, HiClock } from 'react-icons/hi';
import { Contact } from '@/hooks/useContacts';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface AnalyticsCardProps {
  contacts: Contact[];
}

export function AnalyticsCard({ contacts }: AnalyticsCardProps) {
  const totalContacts = contacts.length;
  const favoriteCount = contacts.filter(c => c.isFavorite).length;
  const recentlyAdded = contacts.filter(c => {
    const daysDiff = (Date.now() - new Date(c.createdAt).getTime()) / (1000 * 60 * 60 * 24);
    return daysDiff <= 7;
  }).length;

  const chartData = [
    { name: 'Favorites', value: favoriteCount, color: 'hsl(245 65% 60%)' },
    { name: 'Regular', value: totalContacts - favoriteCount, color: 'hsl(280 60% 65%)' },
  ];

  const stats = [
    { label: 'Total Contacts', value: totalContacts, icon: HiUsers, color: 'text-primary' },
    { label: 'Favorites', value: favoriteCount, icon: HiStar, color: 'text-secondary' },
    { label: 'Recent (7d)', value: recentlyAdded, icon: HiClock, color: 'text-accent' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full bg-card border border-border rounded-xl p-6 shadow-lg"
    >
      <h2 className="text-xl font-bold text-foreground mb-6">Contact Analytics</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Stats */}
        <div className="space-y-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-4 p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors"
            >
              <div className={`p-3 rounded-lg bg-background ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chart */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center justify-center"
        >
          {totalContacts > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '0.5rem',
                    color: 'hsl(var(--foreground))',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="text-center text-muted-foreground py-8">
              <p>No data to display</p>
            </div>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
}
