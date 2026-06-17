import { motion } from 'framer-motion';
import { Clock, Filter, Download } from 'lucide-react';
import { recentAnalyses } from '../data/mockData';
import { getEmotionEmoji } from '../lib/utils';
import { useState } from 'react';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function RecentAnalyses() {
  const [filterRisk, setFilterRisk] = useState<string>('All');
  const risks = ['All', 'Low', 'Medium', 'High'];

  const filtered = filterRisk === 'All'
    ? recentAnalyses
    : recentAnalyses.filter(r => r.risk === filterRisk);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item} className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="page-title">Recent Analyses</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Complete history of emotion & cause detection results</p>
        </div>
        <button className="btn-secondary flex items-center gap-2">
          <Download className="w-4 h-4" /> Export CSV
        </button>
      </motion.div>

      {/* Filter */}
      <motion.div variants={item} className="flex items-center gap-3 flex-wrap">
        <Filter className="w-4 h-4 text-gray-400" />
        {risks.map(risk => (
          <button
            key={risk}
            onClick={() => setFilterRisk(risk)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${filterRisk === risk ? 'gradient-primary text-white shadow-lg shadow-primary-500/30' : 'glass-card text-gray-600 dark:text-gray-300 hover:shadow-md'}`}
          >
            {risk} Risk
          </button>
        ))}
        <span className="text-xs text-gray-400 ml-2">{filtered.length} results</span>
      </motion.div>

      {/* Table */}
      <motion.div variants={item} className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/80">
                <th className="text-left py-4 px-5 text-gray-500 dark:text-gray-400 font-medium text-xs uppercase tracking-wider">Date</th>
                <th className="text-left py-4 px-5 text-gray-500 dark:text-gray-400 font-medium text-xs uppercase tracking-wider">Time</th>
                <th className="text-left py-4 px-5 text-gray-500 dark:text-gray-400 font-medium text-xs uppercase tracking-wider">Emotion</th>
                <th className="text-left py-4 px-5 text-gray-500 dark:text-gray-400 font-medium text-xs uppercase tracking-wider">Confidence</th>
                <th className="text-left py-4 px-5 text-gray-500 dark:text-gray-400 font-medium text-xs uppercase tracking-wider">Cause</th>
                <th className="text-left py-4 px-5 text-gray-500 dark:text-gray-400 font-medium text-xs uppercase tracking-wider">Risk</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row, i) => (
                <motion.tr
                  key={row.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                >
                  <td className="py-4 px-5 text-gray-700 dark:text-gray-300 font-medium">{row.date}</td>
                  <td className="py-4 px-5 text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" /> {row.time}
                  </td>
                  <td className="py-4 px-5">
                    <span className="flex items-center gap-2">
                      <span className="text-lg">{getEmotionEmoji(row.emotion)}</span>
                      <span className="font-medium text-gray-700 dark:text-gray-300">{row.emotion}</span>
                    </span>
                  </td>
                  <td className="py-4 px-5">
                    <div className="flex items-center gap-3">
                      <div className="progress-bar w-24">
                        <div className="progress-bar-fill gradient-primary" style={{ width: `${row.confidence}%` }} />
                      </div>
                      <span className="text-gray-600 dark:text-gray-400 text-xs font-medium">{row.confidence}%</span>
                    </div>
                  </td>
                  <td className="py-4 px-5 text-gray-700 dark:text-gray-300">{row.cause}</td>
                  <td className="py-4 px-5">
                    <span className={`badge-${row.risk === 'Low' ? 'success' : row.risk === 'Medium' ? 'warning' : 'danger'}`}>
                      {row.risk}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="p-12 text-center">
            <p className="text-gray-400 dark:text-gray-500">No analyses found for this filter.</p>
          </div>
        )}
      </motion.div>

      {/* Summary Stats */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Analyses', value: recentAnalyses.length, color: 'text-primary-500' },
          { label: 'Avg Confidence', value: `${Math.round(recentAnalyses.reduce((a, r) => a + r.confidence, 0) / recentAnalyses.length)}%`, color: 'text-emerald-500' },
          { label: 'Most Common Risk', value: 'Medium', color: 'text-amber-500' },
        ].map((stat, i) => (
          <div key={i} className="glass-card p-5 text-center">
            <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}
