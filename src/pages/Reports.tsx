import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, Download, Printer, Calendar, TrendingUp, Brain, Shield, Lightbulb, Mail, X, Send, CheckCircle } from 'lucide-react';
import { recentAnalyses, aiInsights, dashboardStats, riskAssessment } from '../data/mockData';
import { getEmotionEmoji } from '../lib/utils';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function Reports() {
  const handlePrint = () => window.print();
  const [showEmailModal, setShowEmailModal] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [emailForm, setEmailForm] = useState({ to: '', subject: 'Mental Health Analysis Report', message: '' });

  const defaultEmailBody = `Hello,\n\nYour latest Mental Health Analytics Report has been generated successfully.\n\nThe attached report includes:\n\n• Detected Emotion\n• Emotion Cause\n• Risk Assessment\n• Emotion Timeline Summary\n• AI Insights\n• Personalized Recommendations\n\nThank you for using MindSight AI.`;

  const handleSendEmail = () => {
    setEmailSent(true);
    setTimeout(() => { setEmailSent(false); setShowEmailModal(false); setEmailForm({ to: '', subject: 'Mental Health Analysis Report', message: '' }); }, 2500);
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item} className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="page-title">Reports</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Professional mental health analysis reports</p>
        </div>
        <div className="flex gap-3 flex-wrap">
          <button onClick={() => setShowEmailModal(true)} className="btn-secondary flex items-center gap-2">
            <Mail className="w-4 h-4" /> Email Report
          </button>
          <button onClick={handlePrint} className="btn-secondary flex items-center gap-2">
            <Printer className="w-4 h-4" /> Print
          </button>
          <button onClick={handlePrint} className="btn-primary flex items-center gap-2">
            <Download className="w-4 h-4" /> Export PDF
          </button>
        </div>
      </motion.div>

      {/* Report Content */}
      <motion.div variants={item} id="report-content" className="glass-card p-8 space-y-8">
        {/* Report Header */}
        <div className="text-center border-b border-gray-200 dark:border-gray-700 pb-6">
          <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4 shadow-xl shadow-primary-500/30">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Mental Health Analysis Report</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Emotion Cause Detection for Mental Health Support</p>
          <div className="flex items-center justify-center gap-4 mt-3 text-sm text-gray-400">
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Generated: Jan 15, 2025</span>
            <span>|</span>
            <span>Period: Last 30 Days</span>
          </div>
        </div>

        {/* Overview */}
        <div>
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary-500" /> Overview
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Mental Health Index', value: `${dashboardStats.mentalHealthIndex}/100` },
              { label: 'Current Emotion', value: dashboardStats.currentEmotion },
              { label: 'Risk Score', value: `${dashboardStats.riskScore}%` },
              { label: 'Emotional Stability', value: `${dashboardStats.emotionalStability}%` },
            ].map((stat, i) => (
              <div key={i} className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-4 text-center">
                <p className="text-xs text-gray-400 mb-1">{stat.label}</p>
                <p className="text-lg font-bold text-gray-900 dark:text-white">{stat.value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Analyses */}
        <div>
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Brain className="w-5 h-5 text-secondary-500" /> Detected Emotions & Causes
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-700">
                  <th className="text-left py-2 px-3 text-gray-500 font-medium">Date</th>
                  <th className="text-left py-2 px-3 text-gray-500 font-medium">Emotion</th>
                  <th className="text-left py-2 px-3 text-gray-500 font-medium">Confidence</th>
                  <th className="text-left py-2 px-3 text-gray-500 font-medium">Cause</th>
                  <th className="text-left py-2 px-3 text-gray-500 font-medium">Risk</th>
                </tr>
              </thead>
              <tbody>
                {recentAnalyses.map(row => (
                  <tr key={row.id} className="border-b border-gray-100 dark:border-gray-800">
                    <td className="py-2 px-3 text-gray-700 dark:text-gray-300">{row.date}</td>
                    <td className="py-2 px-3">{getEmotionEmoji(row.emotion)} {row.emotion}</td>
                    <td className="py-2 px-3 text-gray-700 dark:text-gray-300">{row.confidence}%</td>
                    <td className="py-2 px-3 text-gray-700 dark:text-gray-300">{row.cause}</td>
                    <td className="py-2 px-3">
                      <span className={`badge-${row.risk === 'Low' ? 'success' : row.risk === 'Medium' ? 'warning' : 'danger'}`}>{row.risk}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Risk Assessment */}
        <div>
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Shield className="w-5 h-5 text-amber-500" /> Risk Assessment
          </h3>
          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-5">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Current risk level: <strong className="text-emerald-500">{riskAssessment.currentLevel}</strong> (Score: {riskAssessment.currentScore}/100).
              Trend is improving with a 13% reduction from the previous month. Key contributing factors include
              emotional stability ({riskAssessment.factors[0].score}%), stress management ({riskAssessment.factors[1].score}%),
              and social support ({riskAssessment.factors[2].score}%).
            </p>
          </div>
        </div>

        {/* Recommendations */}
        <div>
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-emerald-500" /> Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {['Practice mock interviews regularly', 'Create structured study schedule', 'Practice mindfulness meditation daily', 'Seek professional career counseling', 'Maintain regular sleep schedule', 'Join peer support groups'].map((rec, i) => (
              <div key={i} className="flex items-center gap-2 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                <span className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center text-white text-xs font-bold flex-shrink-0">{i + 1}</span>
                <span className="text-sm text-gray-700 dark:text-gray-300">{rec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights */}
        <div>
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-accent-500" /> AI Insights
          </h3>
          <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-5">
            <p className="text-sm text-gray-600 dark:text-gray-400">{aiInsights.summary}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 dark:border-gray-700 pt-4 text-center text-xs text-gray-400">
          <p>Generated by MindSight AI Mental Health Analytics Platform</p>
          <p className="mt-1">Powered by BERT + RoBERTa | ECC 2025 & RECCON Datasets</p>
        </div>
      </motion.div>

      {/* Email Report Modal */}
      <AnimatePresence>
        {showEmailModal && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => !emailSent && setShowEmailModal(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card p-6 w-full max-w-lg"
              onClick={(e) => e.stopPropagation()}
            >
              {emailSent ? (
                <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Report Sent!</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">The report has been emailed to {emailForm.to}</p>
                </motion.div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
                        <Mail className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="font-semibold text-lg text-gray-900 dark:text-white">Send Report via Email</h3>
                    </div>
                    <button onClick={() => setShowEmailModal(false)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                      <X className="w-5 h-5 text-gray-500" />
                    </button>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Recipient Email</label>
                      <input
                        type="email"
                        value={emailForm.to}
                        onChange={(e) => setEmailForm({ ...emailForm, to: e.target.value })}
                        placeholder="therapist@example.com or user@email.com"
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Subject</label>
                      <input
                        type="text"
                        value={emailForm.subject}
                        onChange={(e) => setEmailForm({ ...emailForm, subject: e.target.value })}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Message (optional)</label>
                      <textarea
                        value={emailForm.message || defaultEmailBody}
                        onChange={(e) => setEmailForm({ ...emailForm, message: e.target.value })}
                        className="input-field min-h-[180px] resize-none text-xs leading-relaxed font-mono"
                      />
                    </div>

                    {/* Attachment indicator */}
                    <div className="flex items-center gap-2 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                      <FileText className="w-4 h-4 text-primary-500" />
                      <div className="flex-1">
                        <p className="text-xs font-medium text-gray-700 dark:text-gray-300">Report_Attachment.pdf</p>
                        <p className="text-xs text-gray-400">Auto-generated PDF report will be attached</p>
                      </div>
                      <span className="badge-info">PDF</span>
                    </div>

                    <div className="flex gap-3">
                      <button onClick={() => setShowEmailModal(false)} className="btn-secondary flex-1">
                        Cancel
                      </button>
                      <button
                        onClick={handleSendEmail}
                        disabled={!emailForm.to}
                        className="btn-primary flex-1 flex items-center justify-center gap-2"
                      >
                        <Send className="w-4 h-4" /> Send Report
                      </button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
