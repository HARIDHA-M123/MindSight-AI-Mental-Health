import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Brain, Mic, Search, AlertTriangle,
  Clock, Lightbulb, Sparkles, FileText, Settings,
  ChevronLeft, ChevronRight, Activity, X, List, Mail,
  ScanFace, Film, Layers, ClipboardList
} from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/multimodal', label: 'Multimodal Detection', icon: Layers },
  { path: '/emotion-detection', label: 'Text Emotion', icon: Brain },
  { path: '/voice-detection', label: 'Voice Emotion', icon: Mic },
  { path: '/facial-detection', label: 'Facial Expression', icon: ScanFace },
  { path: '/video-detection', label: 'Video Analysis', icon: Film },
  { path: '/cause-detection', label: 'Cause Detection', icon: Search },
  { path: '/assessment', label: 'Health Assessment', icon: ClipboardList },
  { path: '/risk-assessment', label: 'Risk Assessment', icon: AlertTriangle },
  { path: '/timeline', label: 'Emotion Timeline', icon: Clock },
  { path: '/recommendations', label: 'Recommendations', icon: Lightbulb },
  { path: '/ai-insights', label: 'AI Insights', icon: Sparkles },
  { path: '/reports', label: 'Reports', icon: FileText },
  { path: '/recent-analyses', label: 'Recent Analyses', icon: List },
  { path: '/email-center', label: 'Email Center', icon: Mail },
  { path: '/settings', label: 'Settings', icon: Settings },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        className={`fixed top-0 left-0 h-full z-50 flex flex-col
          bg-white/80 dark:bg-gray-900/80 backdrop-blur-2xl
          border-r border-gray-200/50 dark:border-gray-700/50
          shadow-xl shadow-indigo-500/5 dark:shadow-indigo-500/10
          transition-all duration-300 ease-in-out
          ${collapsed ? 'w-20' : 'w-72'}
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Header */}
        <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'} p-4 border-b border-gray-200/50 dark:border-gray-700/50`}>
          {!collapsed && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-primary-500/30">
                <Activity className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-sm text-gray-900 dark:text-white leading-tight">MindSight</h1>
                <p className="text-xs text-gray-500 dark:text-gray-400">AI Mental Health</p>
              </div>
            </motion.div>
          )}
          {collapsed && (
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-lg shadow-primary-500/30">
              <Activity className="w-5 h-5 text-white" />
            </div>
          )}
          {/* Close button for mobile */}
          <button onClick={onClose} className="lg:hidden p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
            <X className="w-5 h-5 text-gray-500" />
          </button>
          {/* Collapse button for desktop */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden lg:flex p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
          >
            {collapsed ? <ChevronRight className="w-4 h-4 text-gray-500" /> : <ChevronLeft className="w-4 h-4 text-gray-500" />}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {navItems.map((item) => {
            const isActive = location.pathname === item.path;
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`${isActive ? 'sidebar-link-active' : 'sidebar-link'} ${collapsed ? 'justify-center px-2' : ''}`}
                title={collapsed ? item.label : undefined}
              >
                <Icon className={`w-5 h-5 flex-shrink-0 ${isActive ? 'text-primary-500' : ''}`} />
                {!collapsed && <span className="text-sm truncate">{item.label}</span>}
              </NavLink>
            );
          })}
        </nav>

        {/* Footer */}
        {!collapsed && (
          <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/50">
            <div className="glass-card p-3 text-center">
              <p className="text-xs text-gray-500 dark:text-gray-400">Powered by</p>
              <p className="text-sm font-semibold text-gradient">BERT + RoBERTa AI</p>
            </div>
          </div>
        )}
      </motion.aside>
    </>
  );
}
