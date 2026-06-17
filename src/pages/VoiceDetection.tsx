import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, MicOff, Upload, Loader2, Volume2, Activity } from 'lucide-react';
import { voiceAnalysisSample } from '../data/mockData';

const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

export default function VoiceDetection() {
  const [recording, setRecording] = useState(false);
  const [timer, setTimer] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<typeof voiceAnalysisSample | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [waveformBars, setWaveformBars] = useState<number[]>(Array(30).fill(10));

  useEffect(() => {
    if (recording) {
      timerRef.current = setInterval(() => {
        setTimer(t => t + 1);
        setWaveformBars(prev => prev.map(() => Math.random() * 80 + 10));
      }, 1000);
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [recording]);

  const toggleRecording = () => {
    if (recording) {
      setRecording(false);
      setAnalyzing(true);
      setTimeout(() => { setResult(voiceAnalysisSample); setAnalyzing(false); setTimer(0); }, 2500);
    } else {
      setRecording(true);
      setResult(null);
    }
  };

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <motion.div variants={container} initial="hidden" animate="show" className="space-y-6">
      <motion.div variants={item}>
        <h1 className="page-title">Voice Emotion Detection</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Analyze voice tone, pitch, and stress patterns</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recording Panel */}
        <motion.div variants={item} className="glass-card p-8 flex flex-col items-center justify-center text-center space-y-6">
          {/* Animated Mic */}
          <div className="relative">
            <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 ${recording ? 'bg-red-500/20 animate-pulse' : 'bg-primary-500/10'}`}>
              {recording && <div className="absolute inset-0 rounded-full border-4 border-red-400 animate-ping opacity-20" />}
              <button
                onClick={toggleRecording}
                className={`w-24 h-24 rounded-full flex items-center justify-center shadow-xl transition-all ${recording ? 'bg-red-500 hover:bg-red-600' : 'gradient-primary hover:shadow-2xl hover:shadow-primary-500/40'}`}
              >
                {recording ? <MicOff className="w-8 h-8 text-white" /> : <Mic className="w-8 h-8 text-white" />}
              </button>
            </div>
          </div>

          <div>
            <p className="text-lg font-semibold text-gray-900 dark:text-white">
              {recording ? 'Recording...' : analyzing ? 'Analyzing...' : result ? 'Analysis Complete' : 'Tap to Record'}
            </p>
            {recording && <p className="text-3xl font-mono text-red-500 mt-2">{formatTime(timer)}</p>}
            {!recording && !result && <p className="text-sm text-gray-400 mt-1">Click microphone to start recording</p>}
          </div>

          {/* Waveform */}
          <div className="w-full h-20 flex items-center justify-center gap-0.5">
            {waveformBars.map((h, i) => (
              <motion.div
                key={i}
                animate={{ height: recording ? h : 10 }}
                transition={{ duration: 0.3 }}
                className={`w-1 rounded-full ${recording ? 'bg-red-400' : 'bg-gray-300 dark:bg-gray-600'}`}
                style={{ height: recording ? `${h}%` : '10%' }}
              />
            ))}
          </div>

          {analyzing && (
            <div className="flex items-center gap-2 text-primary-500">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-sm">Analyzing voice patterns...</span>
            </div>
          )}

          {/* Upload */}
          <div className="w-full pt-4 border-t border-gray-200 dark:border-gray-700">
            <label className="btn-secondary w-full flex items-center justify-center gap-2 cursor-pointer">
              <Upload className="w-4 h-4" /> Upload Audio File
              <input type="file" accept="audio/*" className="hidden" />
            </label>
          </div>
        </motion.div>

        {/* Results */}
        <motion.div variants={item} className="space-y-4">
          <AnimatePresence mode="wait">
            {!result && !analyzing && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass-card p-12 text-center">
                <Volume2 className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 dark:text-gray-500">Record your voice to analyze emotional patterns</p>
              </motion.div>
            )}
            {analyzing && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="glass-card p-12 text-center">
                <Loader2 className="w-16 h-16 text-primary-500 animate-spin mx-auto mb-4" />
                <p className="text-gray-500">Processing voice markers...</p>
              </motion.div>
            )}
            {result && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                {/* Main result */}
                <div className="glass-card p-6">
                  <div className="text-center mb-4">
                    <p className="text-4xl mb-2">😢</p>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{result.emotion}</h3>
                    <p className="text-primary-500 font-semibold">{result.confidence}% Confidence</p>
                  </div>
                  <div className="progress-bar w-full">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${result.confidence}%` }} transition={{ duration: 1 }} className="progress-bar-fill gradient-primary" />
                  </div>
                </div>

                {/* Transcript */}
                <div className="glass-card p-4">
                  <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-2">Speech Transcript</h4>
                  <p className="text-sm text-gray-500 dark:text-gray-400 italic">"{result.transcript}"</p>
                </div>

                {/* Voice Markers */}
                <div className="glass-card p-4">
                  <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3 flex items-center gap-2">
                    <Activity className="w-4 h-4 text-primary-500" /> Voice Markers
                  </h4>
                  <div className="grid grid-cols-2 gap-3">
                    {Object.entries(result.voiceMarkers).map(([key, val]) => (
                      <div key={key} className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-3">
                        <p className="text-xs text-gray-400 capitalize">{key}</p>
                        <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">{val}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stress Indicators */}
                <div className="glass-card p-4">
                  <h4 className="font-medium text-sm text-gray-700 dark:text-gray-300 mb-3">Stress Indicators</h4>
                  <div className="space-y-3">
                    {Object.entries(result.stressIndicators).map(([key, val]) => (
                      <div key={key}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-500 capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                          <span className="text-gray-700 dark:text-gray-300 font-medium">{typeof val === 'number' ? `${val}%` : val}</span>
                        </div>
                        {typeof val === 'number' && (
                          <div className="progress-bar">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${val}%` }} transition={{ duration: 1, delay: 0.5 }}
                              className={`progress-bar-fill ${val > 60 ? 'gradient-danger' : val > 40 ? 'gradient-warning' : 'gradient-success'}`}
                            />
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}
