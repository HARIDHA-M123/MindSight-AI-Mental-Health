import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Brain, Target, AlertCircle, MessageSquare } from 'lucide-react';
import { causeExamples } from '../data/mockData';
import { getEmotionEmoji } from '../lib/utils';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function CauseDetection() {
  const [selectedCause, setSelectedCause] = useState(0);
  const [inputText, setInputText] = useState('');

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <h1 className="page-title">Cause Detection</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Identify root causes behind detected emotions using AI</p>
      </motion.div>

      {/* Input Section */}
      <motion.div variants={item} className="glass-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <MessageSquare className="w-5 h-5 text-primary-500" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Enter Conversation</h3>
        </div>
        <textarea
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Paste or type a conversation to detect the cause of emotions..."
          className="input-field min-h-[120px] resize-none"
        />
        <button className="btn-primary mt-4 flex items-center gap-2">
          <Search className="w-4 h-4" /> Detect Cause
        </button>
      </motion.div>

      {/* Cause Analysis Results */}
      <motion.div variants={item}>
        <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <Target className="w-5 h-5 text-primary-500" /> Analysis Examples
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {causeExamples.map((example, idx) => (
            <motion.div
              key={idx}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedCause(idx)}
              className={`glass-card-hover p-5 cursor-pointer ${selectedCause === idx ? 'ring-2 ring-primary-500' : ''}`}
            >
              <div className="flex items-start gap-4">
                <div className="text-3xl">{getEmotionEmoji(example.emotion)}</div>
                <div className="flex-1 space-y-3">
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Detected Emotion</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{example.emotion}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Detected Cause</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{example.cause}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Category</p>
                    <span className="badge-info">{example.category}</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-400 mb-1">Confidence</p>
                    <div className="flex items-center gap-2">
                      <div className="progress-bar flex-1">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${example.confidence}%` }}
                          transition={{ duration: 1 }}
                          className="progress-bar-fill gradient-primary"
                        />
                      </div>
                      <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{example.confidence}%</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* AI Explanation */}
      <motion.div variants={item} className="glass-card p-6">
        <div className="flex items-center gap-2 mb-3">
          <Brain className="w-5 h-5 text-primary-500" />
          <h3 className="font-semibold text-gray-900 dark:text-white">AI Explanation</h3>
        </div>
        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-5">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="font-medium text-gray-900 dark:text-white mb-1">
                {causeExamples[selectedCause].emotion} → {causeExamples[selectedCause].cause}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {causeExamples[selectedCause].explanation}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
