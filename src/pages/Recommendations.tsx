import { useState } from 'react';
import { motion } from 'framer-motion';
import { Lightbulb, CheckCircle, ArrowRight, Filter } from 'lucide-react';
import { recommendationsData } from '../data/mockData';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const categoryColors: Record<string, string> = {
  'Career Stress': 'from-indigo-500 to-blue-500',
  'Academic Pressure': 'from-violet-500 to-purple-500',
  'Relationship Issues': 'from-pink-500 to-rose-500',
  'Financial Worry': 'from-amber-500 to-orange-500',
  'Health Concerns': 'from-emerald-500 to-teal-500',
};

export default function Recommendations() {
  const categories = Object.keys(recommendationsData);
  const [selectedCategory, setSelectedCategory] = useState(categories[0]);

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <h1 className="page-title">Recommendations</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Personalized suggestions based on detected emotion causes</p>
      </motion.div>

      {/* Category Filter */}
      <motion.div variants={item} className="flex flex-wrap gap-2">
        <Filter className="w-4 h-4 text-gray-400 mt-2" />
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedCategory === cat ? 'gradient-primary text-white shadow-lg shadow-primary-500/30' : 'glass-card text-gray-600 dark:text-gray-300 hover:shadow-md'}`}
          >
            {cat}
          </button>
        ))}
      </motion.div>

      {/* Recommendations */}
      <motion.div variants={item} className="space-y-4">
        {recommendationsData[selectedCategory]?.map((rec, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="glass-card p-6"
          >
            <div className="flex items-start gap-4">
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${categoryColors[selectedCategory] || 'gradient-primary'} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white">Cause: {rec.cause}</h3>
                  <span className={`badge-${rec.priority === 'High' ? 'danger' : 'warning'}`}>{rec.priority} Priority</span>
                </div>
                <div className="space-y-2">
                  {rec.recommendations.map((r, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 + 0.3 }}
                      className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors group"
                    >
                      <CheckCircle className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">{r}</span>
                      <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-primary-500 transition-colors" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Summary Card */}
      <motion.div variants={item} className="glass-card p-6">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-2">AI Recommendation Summary</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Based on your emotion cause analysis, the system recommends focusing on <strong>{selectedCategory.toLowerCase()}</strong> interventions.
          Prioritize high-impact recommendations and track progress over time. Consistent application of these suggestions
          has shown to improve emotional well-being by up to 25% in similar cases.
        </p>
      </motion.div>
    </motion.div>
  );
}
