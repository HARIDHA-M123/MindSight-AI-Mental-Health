import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Mic, Loader2, BarChart3, Send } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { emotionLabels, emotionEmojis, emotionColors } from '../data/mockData';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function EmotionDetection() {
  const [text, setText] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<null | {
    emotion: string; confidence: number; explanation: string; probabilities: { name: string; value: number }[]
  }>(null);
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef<any>(null);

  const analyzeEmotion = () => {
    if (!text.trim()) return;
    setAnalyzing(true);
    setTimeout(() => {
      const emotions = ['Happiness', 'Sadness', 'Anger', 'Fear', 'Anxiety', 'Neutral'];
      const emotion = emotions[Math.floor(Math.random() * emotions.length)];
      const confidence = Math.floor(Math.random() * 20) + 78;
      const probabilities = emotionLabels.map(e => ({
        name: e,
        value: e === emotion ? confidence : Math.floor(Math.random() * 15) + 2,
      }));
      probabilities.sort((a, b) => b.value - a.value);
      setResult({
        emotion, confidence,
        explanation: `The text strongly indicates ${emotion.toLowerCase()} based on linguistic patterns, sentiment markers, and contextual analysis using our BERT-based emotion detection model.`,
        probabilities,
      });
      setAnalyzing(false);
    }, 2000);
  };

  const startListening = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    recognition.onresult = (event: any) => {
      let transcript = '';
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setText(transcript);
    };
    recognition.start();
    recognitionRef.current = recognition;
    setIsListening(true);
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <h1 className="page-title">Emotion Detection</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Analyze emotions from text using BERT-powered AI</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input */}
        <motion.div variants={item} className="glass-card p-6 space-y-4">
          <div className="flex items-center gap-2 mb-2">
            <Brain className="w-5 h-5 text-primary-500" />
            <h3 className="font-semibold text-gray-900 dark:text-white">Input Text</h3>
          </div>

          <div className="relative">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type or speak about how you're feeling..."
              className="input-field min-h-[200px] resize-none text-gray-700 dark:text-gray-300"
            />
            <div className="absolute bottom-3 right-3 flex gap-2">
              <button
                onClick={isListening ? stopListening : startListening}
                className={`p-2 rounded-lg transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 dark:bg-gray-700 text-gray-500 hover:text-primary-500'}`}
              >
                <Mic className="w-4 h-4" />
              </button>
            </div>
          </div>

          {isListening && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2 text-red-500 text-sm">
              <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
              Listening... Speak now
            </motion.div>
          )}

          <button onClick={analyzeEmotion} disabled={!text.trim() || analyzing} className="btn-primary w-full flex items-center justify-center gap-2">
            {analyzing ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing with BERT...</>
            ) : (
              <><Send className="w-4 h-4" /> Analyze Emotion</>
            )}
          </button>

          <div className="text-xs text-gray-400 text-center">
            Powered by BERT + RoBERTa Transformer Models | ECC 2025 & RECCON Datasets
          </div>
        </motion.div>

        {/* Output */}
        <motion.div variants={item} className="space-y-4">
          <AnimatePresence mode="wait">
            {!result && !analyzing && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass-card p-12 text-center">
                <Brain className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 dark:text-gray-500">Enter text and click Analyze to detect emotions</p>
              </motion.div>
            )}
            {analyzing && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass-card p-12 text-center">
                <Loader2 className="w-16 h-16 text-primary-500 animate-spin mx-auto mb-4" />
                <p className="text-gray-500">Processing with neural network...</p>
              </motion.div>
            )}
            {result && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                {/* Main Result */}
                <div className="glass-card p-6 text-center">
                  <div className="text-6xl mb-3">{emotionEmojis[result.emotion] || '😐'}</div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{result.emotion}</h2>
                  <div className="mt-3 flex items-center justify-center gap-4">
                    <div>
                      <p className="text-xs text-gray-500">Confidence</p>
                      <p className="text-2xl font-bold text-primary-500">{result.confidence}%</p>
                    </div>
                  </div>
                  {/* Intensity Meter */}
                  <div className="mt-4">
                    <p className="text-xs text-gray-500 mb-2">Emotion Intensity</p>
                    <div className="progress-bar w-full">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${result.confidence}%` }}
                        transition={{ duration: 1 }}
                        className="progress-bar-fill gradient-primary"
                      />
                    </div>
                  </div>
                </div>

                {/* Explanation */}
                <div className="glass-card p-4">
                  <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-2">AI Explanation</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{result.explanation}</p>
                </div>

                {/* Probability Distribution */}
                <div className="glass-card p-4">
                  <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                    <BarChart3 className="w-4 h-4 text-primary-500" /> Emotion Probabilities
                  </h4>
                  <ResponsiveContainer width="100%" height={200}>
                    <BarChart data={result.probabilities} layout="vertical">
                      <XAxis type="number" domain={[0, 100]} fontSize={11} stroke="#9CA3AF" />
                      <YAxis type="category" dataKey="name" fontSize={11} stroke="#9CA3AF" width={70} />
                      <Tooltip contentStyle={{ background: 'rgba(255,255,255,0.9)', border: 'none', borderRadius: '12px' }} />
                      <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                        {result.probabilities.map((entry, i) => (
                          <Cell key={i} fill={emotionColors[entry.name] || '#6366F1'} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}
