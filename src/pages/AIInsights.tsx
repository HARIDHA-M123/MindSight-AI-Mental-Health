import { motion } from 'framer-motion';
import { Sparkles, Brain, Target, TrendingUp, AlertCircle, Lightbulb } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { aiInsights } from '../data/mockData';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

function InsightCard({ title, icon: Icon, items, color }: { title: string; icon: any; items: string[]; color: string }) {
  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className={`w-8 h-8 rounded-lg bg-gradient-to-r ${color} flex items-center justify-center shadow-lg`}>
          <Icon className="w-4 h-4 text-white" />
        </div>
        <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
      </div>
      <div className="space-y-2">
        {items.map((insight, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="flex items-start gap-2 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-gray-600 dark:text-gray-400">{insight}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default function AIInsights() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <h1 className="page-title">AI Insights</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Deep learning-powered mental health pattern analysis</p>
      </motion.div>

      {/* Summary Banner */}
      <motion.div variants={item} className="glass-card p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0 shadow-lg">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Mental Health Summary</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">{aiInsights.summary}</p>
          </div>
        </div>
      </motion.div>

      {/* Pattern Analysis Cards */}
      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <InsightCard title="Emotion Pattern Analysis" icon={Brain} items={aiInsights.emotionPatterns} color="from-indigo-500 to-blue-500" />
        <InsightCard title="Cause Pattern Analysis" icon={Target} items={aiInsights.causePatterns} color="from-violet-500 to-purple-500" />
        <InsightCard title="Behavior Trends" icon={TrendingUp} items={aiInsights.behaviorTrends} color="from-emerald-500 to-teal-500" />
        <InsightCard title="Predictive Insights" icon={Lightbulb} items={aiInsights.predictions} color="from-amber-500 to-orange-500" />
      </motion.div>

      {/* Risk Evolution Chart */}
      <motion.div variants={item} className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <AlertCircle className="w-5 h-5 text-primary-500" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Risk Evolution Over Time</h3>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={aiInsights.riskEvolution}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
            <XAxis dataKey="month" stroke="#9CA3AF" fontSize={12} />
            <YAxis stroke="#9CA3AF" fontSize={12} domain={[0, 100]} />
            <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '12px' }} />
            <Line type="monotone" dataKey="risk" stroke="#6366F1" strokeWidth={3} dot={{ fill: '#6366F1', r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>
    </motion.div>
  );
}
