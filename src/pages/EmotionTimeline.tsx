import { useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Calendar, TrendingUp } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, AreaChart, Area } from 'recharts';
import { dailyTimeline, weeklyTimeline, monthlyTimeline, emotionEmojis } from '../data/mockData';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function EmotionTimeline() {
  const [activeTab, setActiveTab] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const tabs = [
    { key: 'daily' as const, label: 'Daily', icon: Clock },
    { key: 'weekly' as const, label: 'Weekly', icon: Calendar },
    { key: 'monthly' as const, label: 'Monthly', icon: TrendingUp },
  ];

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <h1 className="page-title">Emotion Timeline</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Track emotional changes over time with visual analytics</p>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={item} className="flex gap-2 bg-gray-100 dark:bg-gray-800/50 rounded-xl p-1 w-fit">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab.key ? 'bg-white dark:bg-gray-700 shadow-sm text-primary-500' : 'text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'}`}
            >
              <Icon className="w-4 h-4" /> {tab.label}
            </button>
          );
        })}
      </motion.div>

      {/* Chart */}
      <motion.div variants={item} className="glass-card p-6">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4">
          {activeTab === 'daily' ? 'Daily Emotion Intensity' : activeTab === 'weekly' ? 'Weekly Dominant Emotion' : 'Monthly Trend'}
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          {activeTab === 'daily' ? (
            <AreaChart data={dailyTimeline}>
              <defs>
                <linearGradient id="intensityGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#6366F1" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#6366F1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="date" stroke="#9CA3AF" fontSize={11} tickFormatter={(v) => v.slice(5)} />
              <YAxis stroke="#9CA3AF" fontSize={12} domain={[0, 10]} />
              <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '12px' }} />
              <Area type="monotone" dataKey="intensity" stroke="#6366F1" strokeWidth={3} fill="url(#intensityGrad)" dot={{ fill: '#6366F1', r: 5 }} />
            </AreaChart>
          ) : activeTab === 'weekly' ? (
            <BarChart data={weeklyTimeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="week" stroke="#9CA3AF" fontSize={12} />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '12px' }} />
              <Bar dataKey="avgIntensity" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
            </BarChart>
          ) : (
            <LineChart data={monthlyTimeline}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="month" stroke="#9CA3AF" fontSize={12} />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '12px' }} />
              <Line type="monotone" dataKey="avgRisk" stroke="#6366F1" strokeWidth={3} dot={{ fill: '#6366F1', r: 6 }} />
            </LineChart>
          )}
        </ResponsiveContainer>
      </motion.div>

      {/* Daily Timeline Cards */}
      {activeTab === 'daily' && (
        <motion.div variants={item} className="space-y-3">
          <h3 className="font-semibold text-gray-900 dark:text-white">Emotion History</h3>
          {dailyTimeline.map((entry, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card-hover p-4 flex items-center gap-4"
            >
              <div className="text-3xl">{emotionEmojis[entry.emotion] || '😐'}</div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-medium text-gray-900 dark:text-white">{entry.emotion}</p>
                  <p className="text-xs text-gray-400">{entry.date}</p>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{entry.note}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-xs text-gray-400">Intensity:</span>
                  <div className="progress-bar flex-1 max-w-[120px]">
                    <div className="progress-bar-fill gradient-primary" style={{ width: `${entry.intensity * 10}%` }} />
                  </div>
                  <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{entry.intensity}/10</span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* Weekly summary */}
      {activeTab === 'weekly' && (
        <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {weeklyTimeline.map((entry, i) => (
            <div key={i} className="glass-card-hover p-5 text-center">
              <p className="text-sm text-gray-400 mb-2">{entry.week}</p>
              <p className="text-3xl mb-2">{emotionEmojis[entry.dominantEmotion] || '😐'}</p>
              <p className="font-semibold text-gray-900 dark:text-white">{entry.dominantEmotion}</p>
              <p className="text-xs text-gray-400 mt-1">{entry.sessions} sessions</p>
            </div>
          ))}
        </motion.div>
      )}

      {/* Monthly heatmap-like view */}
      {activeTab === 'monthly' && (
        <motion.div variants={item} className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Monthly Overview</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {monthlyTimeline.map((entry, i) => (
              <div key={i} className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 text-center">
                <p className="text-xs text-gray-400 mb-1">{entry.month}</p>
                <p className="text-2xl mb-1">{emotionEmojis[entry.dominantEmotion] || '😐'}</p>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{entry.dominantEmotion}</p>
                <p className={`text-xs mt-1 ${entry.avgRisk < 40 ? 'text-emerald-500' : entry.avgRisk < 60 ? 'text-amber-500' : 'text-red-500'}`}>
                  Risk: {entry.avgRisk}%
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
