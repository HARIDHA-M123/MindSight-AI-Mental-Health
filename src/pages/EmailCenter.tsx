import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, RefreshCw, CheckCircle, AlertCircle, Clock, Filter, Search, Send, X, FileText, BarChart3 } from 'lucide-react';
import { emailHistory } from '../data/mockData';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.05 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const statusConfig: Record<string, { icon: typeof CheckCircle; color: string; bg: string }> = {
  Delivered: { icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-100 dark:bg-emerald-900/30' },
  Failed: { icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-100 dark:bg-red-900/30' },
  Pending: { icon: Clock, color: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-900/30' },
};

const typeLabels: Record<string, string> = {
  report: 'Report',
  alert: 'Risk Alert',
  summary: 'Summary',
  recommendation: 'Recommendation',
};

export default function EmailCenter() {
  const [filterType, setFilterType] = useState<string>('All');
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [resendingId, setResendingId] = useState<string | null>(null);
  const [showComposeModal, setShowComposeModal] = useState(false);
  const [composeSent, setComposeSent] = useState(false);
  const [composeForm, setComposeForm] = useState({ to: '', subject: '', message: '' });

  const types = ['All', 'Report', 'Risk Alert', 'Summary', 'Recommendation'];
  const statuses = ['All', 'Delivered', 'Failed', 'Pending'];

  const filtered = emailHistory.filter(e => {
    const typeMatch = filterType === 'All' || typeLabels[e.type] === filterType;
    const statusMatch = filterStatus === 'All' || e.status === filterStatus;
    const searchMatch = !searchQuery || e.recipient.toLowerCase().includes(searchQuery.toLowerCase()) || e.subject.toLowerCase().includes(searchQuery.toLowerCase());
    return typeMatch && statusMatch && searchMatch;
  });

  const handleResend = (id: string) => {
    setResendingId(id);
    setTimeout(() => setResendingId(null), 1500);
  };

  const handleCompose = () => {
    setComposeSent(true);
    setTimeout(() => { setComposeSent(false); setShowComposeModal(false); setComposeForm({ to: '', subject: '', message: '' }); }, 2500);
  };

  // Stats
  const totalSent = emailHistory.length;
  const delivered = emailHistory.filter(e => e.status === 'Delivered').length;
  const failed = emailHistory.filter(e => e.status === 'Failed').length;
  const pending = emailHistory.filter(e => e.status === 'Pending').length;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item} className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h1 className="page-title">Email Center</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage sent reports, alerts, and email notifications</p>
        </div>
        <button onClick={() => setShowComposeModal(true)} className="btn-primary flex items-center gap-2">
          <Send className="w-4 h-4" /> Compose Email
        </button>
      </motion.div>

      {/* Stats */}
      <motion.div variants={item} className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Emails', value: totalSent, icon: Mail, color: 'gradient-primary' },
          { label: 'Delivered', value: delivered, icon: CheckCircle, color: 'gradient-success' },
          { label: 'Failed', value: failed, icon: AlertCircle, color: 'gradient-danger' },
          { label: 'Pending', value: pending, icon: Clock, color: 'gradient-warning' },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="stat-card">
              <div className="flex items-center justify-between mb-2">
                <div className={`w-9 h-9 rounded-xl ${stat.color} flex items-center justify-center shadow-lg`}>
                  <Icon className="w-4 h-4 text-white" />
                </div>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">{stat.label}</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
            </div>
          );
        })}
      </motion.div>

      {/* Filters */}
      <motion.div variants={item} className="glass-card p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-3">
          <Filter className="w-4 h-4 text-gray-400" />
          <span className="text-xs text-gray-400 font-medium">Type:</span>
          {types.map(type => (
            <button key={type} onClick={() => setFilterType(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filterType === type ? 'gradient-primary text-white shadow-lg' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
            >{type}</button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Filter className="w-4 h-4 text-gray-400" />
          <span className="text-xs text-gray-400 font-medium">Status:</span>
          {statuses.map(status => (
            <button key={status} onClick={() => setFilterStatus(status)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${filterStatus === status ? 'gradient-primary text-white shadow-lg' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'}`}
            >{status}</button>
          ))}
        </div>
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by email or subject..." className="input-field pl-10 text-sm" />
        </div>
      </motion.div>

      {/* Table */}
      <motion.div variants={item} className="glass-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 dark:bg-gray-800/80">
                <th className="text-left py-4 px-5 text-gray-500 dark:text-gray-400 font-medium text-xs uppercase tracking-wider">Report ID</th>
                <th className="text-left py-4 px-5 text-gray-500 dark:text-gray-400 font-medium text-xs uppercase tracking-wider">Email</th>
                <th className="text-left py-4 px-5 text-gray-500 dark:text-gray-400 font-medium text-xs uppercase tracking-wider">Subject</th>
                <th className="text-left py-4 px-5 text-gray-500 dark:text-gray-400 font-medium text-xs uppercase tracking-wider">Date</th>
                <th className="text-left py-4 px-5 text-gray-500 dark:text-gray-400 font-medium text-xs uppercase tracking-wider">Status</th>
                <th className="text-left py-4 px-5 text-gray-500 dark:text-gray-400 font-medium text-xs uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((email, i) => {
                const status = statusConfig[email.status] || statusConfig.Pending;
                const StatusIcon = status.icon;
                return (
                  <motion.tr key={email.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.03 }}
                    className="border-t border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
                  >
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-2">
                        <FileText className="w-3.5 h-3.5 text-gray-400" />
                        <span className="font-mono text-xs text-gray-700 dark:text-gray-300">{email.id}</span>
                      </div>
                    </td>
                    <td className="py-4 px-5 text-gray-700 dark:text-gray-300 text-xs">{email.recipient}</td>
                    <td className="py-4 px-5">
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-0.5 rounded text-xs font-medium ${
                          email.type === 'alert' ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' :
                          email.type === 'report' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                          email.type === 'summary' ? 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400' :
                          'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                        }`}>{typeLabels[email.type]}</span>
                        <span className="text-gray-700 dark:text-gray-300 text-xs truncate max-w-[180px]">{email.subject}</span>
                      </div>
                    </td>
                    <td className="py-4 px-5 text-gray-500 dark:text-gray-400 text-xs whitespace-nowrap">{email.sentAt}</td>
                    <td className="py-4 px-5">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${status.bg} ${status.color}`}>
                        <StatusIcon className="w-3 h-3" />
                        {email.status}
                      </span>
                    </td>
                    <td className="py-4 px-5">
                      <button
                        onClick={() => handleResend(email.id)}
                        disabled={resendingId === email.id}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                          resendingId === email.id
                            ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-primary-50 hover:text-primary-500 dark:hover:bg-primary-950/30'
                        }`}
                      >
                        {resendingId === email.id ? (
                          <><CheckCircle className="w-3 h-3" /> Sent</>
                        ) : (
                          <><RefreshCw className="w-3 h-3" /> Resend</>
                        )}
                      </button>
                    </td>
                  </motion.tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="p-12 text-center">
            <Mail className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400 dark:text-gray-500">No emails match your filters.</p>
          </div>
        )}
      </motion.div>

      {/* Backend API Info */}
      <motion.div variants={item} className="glass-card p-5">
        <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
          <BarChart3 className="w-4 h-4 text-primary-500" /> Backend API Endpoints
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { method: 'POST', path: '/api/email/send-report', desc: 'Send report via email' },
            { method: 'POST', path: '/api/email/send-alert', desc: 'Send risk alert email' },
            { method: 'GET', path: '/api/email/history', desc: 'Get email history logs' },
          ].map((api, i) => (
            <div key={i} className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className={`px-1.5 py-0.5 rounded text-xs font-bold ${api.method === 'POST' ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'}`}>{api.method}</span>
                <code className="text-xs text-gray-700 dark:text-gray-300 font-mono">{api.path}</code>
              </div>
              <p className="text-xs text-gray-400">{api.desc}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-3">DB Table: <code className="font-mono text-primary-500">email_logs</code> (id, user_id, recipient_email, report_id, subject, status, sent_at)</p>
      </motion.div>

      {/* Compose Modal */}
      <AnimatePresence>
        {showComposeModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => !composeSent && setShowComposeModal(false)}
          >
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
              className="glass-card p-6 w-full max-w-lg" onClick={(e) => e.stopPropagation()}
            >
              {composeSent ? (
                <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="text-center py-8">
                  <CheckCircle className="w-16 h-16 text-emerald-500 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Email Sent!</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Your email has been delivered to {composeForm.to}</p>
                </motion.div>
              ) : (
                <>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex items-center gap-2">
                      <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-lg">
                        <Send className="w-4 h-4 text-white" />
                      </div>
                      <h3 className="font-semibold text-lg text-gray-900 dark:text-white">Compose Email</h3>
                    </div>
                    <button onClick={() => setShowComposeModal(false)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                      <X className="w-5 h-5 text-gray-500" />
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">To</label>
                      <input type="email" value={composeForm.to} onChange={(e) => setComposeForm({ ...composeForm, to: e.target.value })}
                        placeholder="recipient@email.com" className="input-field" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Subject</label>
                      <input type="text" value={composeForm.subject} onChange={(e) => setComposeForm({ ...composeForm, subject: e.target.value })}
                        placeholder="Email subject" className="input-field" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Message</label>
                      <textarea value={composeForm.message} onChange={(e) => setComposeForm({ ...composeForm, message: e.target.value })}
                        placeholder="Write your message..." className="input-field min-h-[120px] resize-none" />
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => setShowComposeModal(false)} className="btn-secondary flex-1">Cancel</button>
                      <button onClick={handleCompose} disabled={!composeForm.to || !composeForm.subject} className="btn-primary flex-1 flex items-center justify-center gap-2">
                        <Send className="w-4 h-4" /> Send Email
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
