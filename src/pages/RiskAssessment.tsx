import { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, TrendingUp, AlertTriangle, Activity, Mail, Send, CheckCircle } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { riskAssessment } from '../data/mockData';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

function RiskGauge({ score }: { score: number }) {
  const circumference = 2 * Math.PI * 90;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const color = score < 40 ? '#10B981' : score < 70 ? '#F59E0B' : '#EF4444';
  return (
    <div className="relative w-56 h-56 mx-auto">
      <svg viewBox="0 0 200 200" className="transform -rotate-90">
        <circle cx="100" cy="100" r="90" fill="none" stroke="currentColor" strokeWidth="12" className="text-gray-200 dark:text-gray-700" />
        <motion.circle
          cx="100" cy="100" r="90" fill="none" stroke={color} strokeWidth="12" strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-4xl font-bold"
          style={{ color }}
        >
          {score}
        </motion.p>
        <p className="text-sm text-gray-500 dark:text-gray-400">Risk Score</p>
      </div>
    </div>
  );
}

export default function RiskAssessment() {
  const riskColor = riskAssessment.currentScore < 40 ? 'text-emerald-500' : riskAssessment.currentScore < 70 ? 'text-amber-500' : 'text-red-500';

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <h1 className="page-title">Risk Assessment</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">AI-evaluated mental health risk analytics</p>
      </motion.div>

      {/* Top Stats */}
      <motion.div variants={item} className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="stat-card text-center">
          <RiskGauge score={riskAssessment.currentScore} />
          <p className={`font-semibold mt-2 ${riskColor}`}>{riskAssessment.currentLevel} Risk</p>
        </div>
        <div className="stat-card text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Activity className="w-5 h-5 text-primary-500" />
            <p className="text-sm text-gray-500">Mental Health Index</p>
          </div>
          <p className="text-5xl font-bold text-gradient">{riskAssessment.mentalHealthIndex}</p>
          <p className="text-sm text-gray-400 mt-1">out of 100</p>
        </div>
        <div className="stat-card text-center">
          <div className="flex items-center justify-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-emerald-500" />
            <p className="text-sm text-gray-500">Trend</p>
          </div>
          <p className="text-3xl font-bold text-emerald-500">Improving</p>
          <p className="text-sm text-gray-400 mt-1">↓ 13% from last month</p>
        </div>
      </motion.div>

      {/* Risk Trend Graph */}
      <motion.div variants={item} className="glass-card p-6">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary-500" /> Historical Risk Analysis
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={riskAssessment.historicalData}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
            <XAxis dataKey="date" stroke="#9CA3AF" fontSize={12} />
            <YAxis stroke="#9CA3AF" fontSize={12} domain={[0, 100]} />
            <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '12px' }} />
            <Line type="monotone" dataKey="score" stroke="#6366F1" strokeWidth={3} dot={{ fill: '#6366F1', r: 6 }} />
          </LineChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Risk Factors */}
      <motion.div variants={item} className="glass-card p-6">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <AlertTriangle className="w-5 h-5 text-amber-500" /> Risk Factors Breakdown
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={riskAssessment.factors} layout="vertical">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
            <XAxis type="number" domain={[0, 100]} stroke="#9CA3AF" fontSize={12} />
            <YAxis type="category" dataKey="name" stroke="#9CA3AF" fontSize={11} width={120} />
            <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '12px' }} />
            <Bar dataKey="score" fill="#8B5CF6" radius={[0, 8, 8, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </motion.div>

      {/* Risk Categories */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { level: 'Low Risk', range: '0-40', color: 'emerald', desc: 'Healthy emotional state with minimal risk indicators.' },
          { level: 'Medium Risk', range: '41-70', color: 'amber', desc: 'Moderate concern. Some stress indicators need attention.' },
          { level: 'High Risk', range: '71-100', color: 'red', desc: 'Significant risk detected. Professional support recommended.' },
        ].map((cat, i) => (
          <div key={i} className={`glass-card-hover p-5 border-l-4 border-${cat.color}-500`}>
            <h4 className={`font-semibold text-${cat.color}-500`}>{cat.level}</h4>
            <p className="text-xs text-gray-400 mb-2">Score: {cat.range}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{cat.desc}</p>
          </div>
        ))}
      </motion.div>

      {/* High Risk Alert Email Section */}
      <motion.div variants={item} className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Mail className="w-5 h-5 text-red-500" />
          <h3 className="font-semibold text-gray-900 dark:text-white">High Risk Alert Email</h3>
        </div>
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-5 space-y-3">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <p className="text-sm text-gray-600 dark:text-gray-400">
              If risk score exceeds <strong className="text-red-500">65%</strong>, an automatic alert email is generated.
            </p>
          </div>
          <div className="border-l-4 border-red-500 pl-4 space-y-2">
            <p className="text-xs font-medium text-gray-700 dark:text-gray-300">Subject: <span className="text-red-500">Mental Health Risk Alert</span></p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Our system detected elevated emotional distress indicators.</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">We recommend:</p>
            <ul className="text-xs text-gray-500 dark:text-gray-400 space-y-1 ml-3 list-disc">
              <li>Reviewing personalized recommendations</li>
              <li>Contacting a counselor</li>
              <li>Seeking professional support if needed</li>
            </ul>
          </div>
          <RiskAlertButton />
        </div>
      </motion.div>
    </motion.div>
  );
}

function RiskAlertButton() {
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);

  const sendAlert = () => {
    setSending(true);
    setTimeout(() => { setSending(false); setSent(true); setTimeout(() => setSent(false), 3000); }, 1500);
  };

  return (
    <div className="pt-2">
      {sent ? (
        <div className="flex items-center gap-2 text-emerald-500 text-sm">
          <CheckCircle className="w-4 h-4" />
          <span>Alert email sent successfully to registered therapist.</span>
        </div>
      ) : (
        <button onClick={sendAlert} disabled={sending}
          className="btn-secondary flex items-center gap-2 text-sm"
        >
          {sending ? (
            <><div className="w-4 h-4 border-2 border-gray-300 border-t-primary-500 rounded-full animate-spin" /> Sending Alert...</>
          ) : (
            <><Send className="w-4 h-4" /> Send Test Risk Alert Email</>
          )}
        </button>
      )}
    </div>
  );
}
