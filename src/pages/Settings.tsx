import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Bell, Shield, Moon, Sun, Database, Cpu, Mail } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function Settings() {
  const { isDark, toggleTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [autoAnalyze, setAutoAnalyze] = useState(true);
  const [dataSharing, setDataSharing] = useState(false);
  const [model, setModel] = useState('bert');
  const [emailRiskAlert, setEmailRiskAlert] = useState(true);
  const [emailWeeklySummary, setEmailWeeklySummary] = useState(true);
  const [emailNewRecommendations, setEmailNewRecommendations] = useState(false);
  const [emailTherapistCopy, setEmailTherapistCopy] = useState(false);
  const [therapistEmail, setTherapistEmail] = useState('');
  const [emailMonthlyReport, setEmailMonthlyReport] = useState(true);
  const [emailAiInsights, setEmailAiInsights] = useState(false);

  const ToggleSwitch = ({ enabled, onChange }: { enabled: boolean; onChange: () => void }) => (
    <button
      onClick={onChange}
      className={`relative w-11 h-6 rounded-full transition-colors ${enabled ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}`}
    >
      <motion.div
        animate={{ x: enabled ? 20 : 2 }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
        className="absolute top-1 w-4 h-4 rounded-full bg-white shadow"
      />
    </button>
  );

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6 max-w-3xl">
      <motion.div variants={item}>
        <h1 className="page-title">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Configure your mental health analytics platform</p>
      </motion.div>

      {/* Profile */}
      <motion.div variants={item} className="glass-card p-6">
        <div className="flex items-center gap-2 mb-5">
          <User className="w-5 h-5 text-primary-500" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Profile</h3>
        </div>
        <div className="flex items-center gap-4 mb-5">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-white text-2xl font-bold shadow-lg">U</div>
          <div>
            <p className="font-semibold text-gray-900 dark:text-white">User Profile</p>
            <p className="text-sm text-gray-400">Research Participant</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Full Name</label>
            <input type="text" defaultValue="Research User" className="input-field" />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Email</label>
            <input type="email" defaultValue="user@research.edu" className="input-field" />
          </div>
        </div>
      </motion.div>

      {/* Appearance */}
      <motion.div variants={item} className="glass-card p-6">
        <div className="flex items-center gap-2 mb-5">
          {isDark ? <Moon className="w-5 h-5 text-primary-500" /> : <Sun className="w-5 h-5 text-amber-500" />}
          <h3 className="font-semibold text-gray-900 dark:text-white">Appearance</h3>
        </div>
        <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
          <div>
            <p className="font-medium text-sm text-gray-700 dark:text-gray-300">Dark Mode</p>
            <p className="text-xs text-gray-400">Switch between light and dark themes</p>
          </div>
          <ToggleSwitch enabled={isDark} onChange={toggleTheme} />
        </div>
      </motion.div>

      {/* Notifications */}
      <motion.div variants={item} className="glass-card p-6">
        <div className="flex items-center gap-2 mb-5">
          <Bell className="w-5 h-5 text-primary-500" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Push Notifications', desc: 'Receive alerts for risk level changes', state: notifications, toggle: () => setNotifications(!notifications) },
            { label: 'Auto-Analyze', desc: 'Automatically analyze new conversations', state: autoAnalyze, toggle: () => setAutoAnalyze(!autoAnalyze) },
          ].map((opt, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
              <div>
                <p className="font-medium text-sm text-gray-700 dark:text-gray-300">{opt.label}</p>
                <p className="text-xs text-gray-400">{opt.desc}</p>
              </div>
              <ToggleSwitch enabled={opt.state} onChange={opt.toggle} />
            </div>
          ))}
        </div>
      </motion.div>

      {/* Email Notifications */}
      <motion.div variants={item} className="glass-card p-6">
        <div className="flex items-center gap-2 mb-5">
          <Mail className="w-5 h-5 text-primary-500" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Email Notifications</h3>
        </div>
        <div className="space-y-3">
          {[
            { label: 'Weekly Mental Health Summary', desc: 'Receive a weekly email with emotion trends and insights', state: emailWeeklySummary, toggle: () => setEmailWeeklySummary(!emailWeeklySummary) },
            { label: 'Risk Alert Notifications', desc: 'Get emailed immediately when risk level changes to High', state: emailRiskAlert, toggle: () => setEmailRiskAlert(!emailRiskAlert) },
            { label: 'Monthly Progress Report', desc: 'Monthly email with full progress analysis and trends', state: emailMonthlyReport, toggle: () => setEmailMonthlyReport(!emailMonthlyReport) },
            { label: 'Recommendation Updates', desc: 'Email notification when new recommendations are generated', state: emailNewRecommendations, toggle: () => setEmailNewRecommendations(!emailNewRecommendations) },
            { label: 'AI Insight Alerts', desc: 'Get notified when AI detects significant pattern changes', state: emailAiInsights, toggle: () => setEmailAiInsights(!emailAiInsights) },
            { label: 'Copy to Therapist', desc: 'Send a copy of all reports to your therapist/counselor', state: emailTherapistCopy, toggle: () => setEmailTherapistCopy(!emailTherapistCopy) },
          ].map((opt, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
              <div>
                <p className="font-medium text-sm text-gray-700 dark:text-gray-300">{opt.label}</p>
                <p className="text-xs text-gray-400">{opt.desc}</p>
              </div>
              <ToggleSwitch enabled={opt.state} onChange={opt.toggle} />
            </div>
          ))}
        </div>
        {emailTherapistCopy && (
          <div className="mt-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
            <label className="text-xs text-gray-400 mb-1 block">Therapist Email Address</label>
            <input
              type="email"
              value={therapistEmail}
              onChange={(e) => setTherapistEmail(e.target.value)}
              placeholder="therapist@hospital.com"
              className="input-field text-sm"
            />
          </div>
        )}
      </motion.div>

      {/* AI Model */}
      <motion.div variants={item} className="glass-card p-6">
        <div className="flex items-center gap-2 mb-5">
          <Cpu className="w-5 h-5 text-primary-500" />
          <h3 className="font-semibold text-gray-900 dark:text-white">AI Model Configuration</h3>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Primary Model</label>
            <select value={model} onChange={(e) => setModel(e.target.value)} className="input-field">
              <option value="bert">BERT Base (Faster)</option>
              <option value="roberta">RoBERTa (More Accurate)</option>
              <option value="distilbert">DistilBERT (Balanced)</option>
            </select>
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Dataset</label>
            <select className="input-field">
              <option>ECC 2025 + RECCON (Combined)</option>
              <option>ECC 2025 Only</option>
              <option>RECCON Only</option>
            </select>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
            <div>
              <p className="font-medium text-sm text-gray-700 dark:text-gray-300">Data Sharing</p>
              <p className="text-xs text-gray-400">Share anonymized data for research</p>
            </div>
            <ToggleSwitch enabled={dataSharing} onChange={() => setDataSharing(!dataSharing)} />
          </div>
        </div>
      </motion.div>

      {/* Privacy */}
      <motion.div variants={item} className="glass-card p-6">
        <div className="flex items-center gap-2 mb-5">
          <Shield className="w-5 h-5 text-primary-500" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Privacy & Security</h3>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
            <div>
              <p className="font-medium text-sm text-gray-700 dark:text-gray-300">End-to-End Encryption</p>
              <p className="text-xs text-gray-400">All data is encrypted at rest and in transit</p>
            </div>
            <span className="badge-success">Active</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
            <div>
              <p className="font-medium text-sm text-gray-700 dark:text-gray-300">Data Retention</p>
              <p className="text-xs text-gray-400">Auto-delete data after 90 days</p>
            </div>
            <span className="badge-info">90 Days</span>
          </div>
        </div>
      </motion.div>

      {/* Backend Config */}
      <motion.div variants={item} className="glass-card p-6">
        <div className="flex items-center gap-2 mb-5">
          <Database className="w-5 h-5 text-primary-500" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Backend Integration</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-gray-400 mb-1 block">API Endpoint</label>
            <input type="text" defaultValue="http://localhost:5000/api" className="input-field text-sm" />
          </div>
          <div>
            <label className="text-xs text-gray-400 mb-1 block">Database</label>
            <input type="text" defaultValue="MySQL - localhost:3306" className="input-field text-sm" />
          </div>
        </div>
        <button className="btn-primary mt-4">Save Settings</button>
      </motion.div>
    </motion.div>
  );
}
