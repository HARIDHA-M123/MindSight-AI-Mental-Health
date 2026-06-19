import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Brain, Heart, Shield, TrendingUp, Activity, Smile,
  ArrowUpRight, ArrowDownRight, Zap, Clock, Layers,
  ScanFace, Film
} from 'lucide-react';
import {
  PieChart, Pie, Cell, ResponsiveContainer,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  BarChart, Bar, Legend
} from 'recharts';
import {
  dashboardStats, emotionDistribution, riskTrendData,
  causeDistribution, weeklyEmotionData
} from '../data/mockData';
import { getEmotionEmoji } from '../lib/utils';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } }
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

const statCards = [
  { label: 'Mental Health Index', value: `${dashboardStats.mentalHealthIndex}/100`, icon: Heart, gradient: 'gradient-primary', trend: '+5%', up: true },
  { label: 'Current Emotion', value: dashboardStats.currentEmotion, icon: Brain, gradient: 'gradient-accent', emoji: getEmotionEmoji(dashboardStats.currentEmotion) },
  { label: 'Risk Score', value: `${dashboardStats.riskScore}%`, icon: Shield, gradient: 'gradient-success', trend: '-8%', up: false },
  { label: 'Emotional Stability', value: `${dashboardStats.emotionalStability}%`, icon: Activity, gradient: 'gradient-warning', trend: '+3%', up: true },
  { label: 'Weekly Trend', value: dashboardStats.weeklyTrend, icon: TrendingUp, gradient: 'gradient-primary', trend: '↑', up: true },
  { label: 'Mood Improvement', value: `${dashboardStats.moodImprovement}%`, icon: Smile, gradient: 'gradient-accent', trend: '+2%', up: true },
];

export default function Dashboard() {
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      {/* Page Title */}
      <motion.div variants={item}>
        <h1 className="page-title">Mental Health Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">AI-powered emotional analytics overview</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <motion.div key={i} variants={item} className="stat-card group">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 rounded-xl ${stat.gradient} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                {stat.trend && (
                  <span className={`flex items-center gap-0.5 text-xs font-medium ${stat.up ? 'text-emerald-500' : 'text-red-500'}`}>
                    {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {stat.trend}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{stat.label}</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white">
                {stat.emoji ? `${stat.emoji} ` : ''}{stat.value}
              </p>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Emotion Distribution */}
        <motion.div variants={item} className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Emotion Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie
                data={emotionDistribution}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
              >
                {emotionDistribution.map((entry, index) => (
                  <Cell key={index} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}
              />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Risk Trend */}
        <motion.div variants={item} className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Risk Trend (This Week)</h3>
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={riskTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="date" stroke="#9CA3AF" fontSize={12} />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip
                contentStyle={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}
              />
              <Line type="monotone" dataKey="score" stroke="#6366F1" strokeWidth={3} dot={{ fill: '#6366F1', r: 5 }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cause Distribution */}
        <motion.div variants={item} className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Cause Distribution</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={causeDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="name" stroke="#9CA3AF" fontSize={11} angle={-20} textAnchor="end" height={60} />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip
                contentStyle={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="count" fill="#8B5CF6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Weekly Heatmap */}
        <motion.div variants={item} className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Weekly Emotion Heatmap</h3>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={weeklyEmotionData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
              <XAxis dataKey="day" stroke="#9CA3AF" fontSize={12} />
              <YAxis stroke="#9CA3AF" fontSize={12} />
              <Tooltip
                contentStyle={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '12px', boxShadow: '0 10px 40px rgba(0,0,0,0.1)' }}
              />
              <Legend />
              <Bar dataKey="Happiness" fill="#10B981" radius={[4, 4, 0, 0]} stackId="a" />
              <Bar dataKey="Sadness" fill="#6366F1" radius={[4, 4, 0, 0]} stackId="a" />
              <Bar dataKey="Anxiety" fill="#EC4899" radius={[4, 4, 0, 0]} stackId="a" />
              <Bar dataKey="Fear" fill="#F59E0B" radius={[4, 4, 0, 0]} stackId="a" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Recent Analyses Link */}
      <motion.div variants={item}>
        <Link to="/recent-analyses" className="glass-card-hover p-5 flex items-center justify-between group cursor-pointer block">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-accent flex items-center justify-center shadow-lg">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Recent Analyses</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">View complete history of emotion & cause detections</p>
            </div>
          </div>
          <ArrowUpRight className="w-5 h-5 text-gray-400 group-hover:text-primary-500 transition-colors" />
        </Link>
      </motion.div>

      {/* Quick Actions + AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div variants={item} className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Multimodal Analysis', icon: Layers, color: 'gradient-primary' },
              { label: 'Facial Expression', icon: ScanFace, color: 'gradient-accent' },
              { label: 'Video Analysis', icon: Film, color: 'gradient-success' },
              { label: 'AI Insights', icon: Zap, color: 'gradient-warning' },
            ].map((action, i) => {
              const Icon = action.icon;
              return (
                <button key={i} className="flex items-center gap-3 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-all group">
                  <div className={`w-9 h-9 rounded-lg ${action.color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{action.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        <motion.div variants={item} className="glass-card p-6">
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Zap className="w-4 h-4 text-amber-500" />
            AI Insights
          </h3>
          <div className="space-y-3">
            {[
              'Your emotional stability has improved by 12% this week.',
              'Career stress detected as primary concern. Consider counseling.',
              'Weekend patterns show higher happiness levels.',
              'Risk score trending downward — keep up positive habits.',
            ].map((insight, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-white text-xs font-bold">{i + 1}</span>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300">{insight}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
