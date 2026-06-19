import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Film, Upload, Play, Square, Loader2, RotateCcw,
  Video, Clock, Eye, Activity, Sparkles, Layers, AudioLines
} from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, Cell, Legend
} from 'recharts';
import { emotionColors, emotionEmojis } from '../data/mockData';

const timelineData = [
  { time: '0:00', Sadness: 45, Fear: 20, Neutral: 30, Happiness: 5 },
  { time: '0:05', Sadness: 52, Fear: 25, Neutral: 18, Happiness: 5 },
  { time: '0:10', Sadness: 68, Fear: 15, Neutral: 12, Happiness: 5 },
  { time: '0:15', Sadness: 75, Fear: 10, Neutral: 10, Happiness: 5 },
  { time: '0:20', Sadness: 82, Fear: 8, Neutral: 5, Happiness: 5 },
  { time: '0:25', Sadness: 78, Fear: 12, Neutral: 5, Happiness: 5 },
  { time: '0:30', Sadness: 85, Fear: 8, Neutral: 2, Happiness: 5 },
  { time: '0:35', Sadness: 65, Fear: 15, Neutral: 10, Happiness: 10 },
  { time: '0:40', Sadness: 50, Fear: 20, Neutral: 15, Happiness: 15 },
  { time: '0:45', Sadness: 40, Fear: 15, Neutral: 20, Happiness: 25 },
  { time: '0:50', Sadness: 30, Fear: 10, Neutral: 25, Happiness: 35 },
  { time: '0:55', Sadness: 25, Fear: 8, Neutral: 30, Happiness: 37 },
  { time: '1:00', Sadness: 20, Fear: 5, Neutral: 35, Happiness: 40 },
];

const frameAnalysis = [
  { frame: 1, time: '0:00', emotion: 'Neutral', confidence: 72, faceDetected: true },
  { frame: 48, time: '0:05', emotion: 'Sadness', confidence: 68, faceDetected: true },
  { frame: 96, time: '0:10', emotion: 'Sadness', confidence: 78, faceDetected: true },
  { frame: 144, time: '0:15', emotion: 'Sadness', confidence: 82, faceDetected: true },
  { frame: 192, time: '0:20', emotion: 'Sadness', confidence: 86, faceDetected: true },
  { frame: 240, time: '0:25', emotion: 'Sadness', confidence: 80, faceDetected: true },
  { frame: 288, time: '0:30', emotion: 'Fear', confidence: 74, faceDetected: true },
  { frame: 336, time: '0:35', emotion: 'Neutral', confidence: 62, faceDetected: true },
  { frame: 384, time: '0:40', emotion: 'Neutral', confidence: 55, faceDetected: false },
  { frame: 432, time: '0:45', emotion: 'Happiness', confidence: 68, faceDetected: true },
  { frame: 480, time: '0:50', emotion: 'Happiness', confidence: 75, faceDetected: true },
  { frame: 528, time: '0:55', emotion: 'Happiness', confidence: 82, faceDetected: true },
];

const overallResult = {
  dominantEmotion: 'Sadness',
  confidence: 84,
  emotionDistribution: [
    { name: 'Sadness', value: 38, fill: emotionColors.Sadness },
    { name: 'Neutral', value: 22, fill: emotionColors.Neutral },
    { name: 'Happiness', value: 18, fill: emotionColors.Happiness },
    { name: 'Fear', value: 12, fill: emotionColors.Fear },
    { name: 'Anxiety', value: 10, fill: emotionColors.Anxiety },
  ],
  stats: {
    totalFrames: 576,
    facesTracked: 1,
    audioChannels: 2,
    duration: '1:00',
    fps: 24,
    resolution: '1080p',
  },
};

export default function VideoDetection() {
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file.name);
      setShowResult(false);
      if (videoRef.current) {
        videoRef.current.src = URL.createObjectURL(file);
      }
    }
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setProgress(0);
    setShowResult(false);
    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) { clearInterval(interval); return 100; }
        return p + 2;
      });
    }, 60);
    await new Promise((r) => setTimeout(r, 3200));
    clearInterval(interval);
    setProgress(100);
    setAnalyzing(false);
    setShowResult(true);
  };

  const handleReset = () => {
    setUploadedFile(null);
    setShowResult(false);
    setProgress(0);
    setAnalyzing(false);
    setPlaying(false);
  };

  const togglePlay = () => {
    if (videoRef.current) {
      if (playing) videoRef.current.pause();
      else videoRef.current.play();
      setPlaying(!playing);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center">
            <Film className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Video Emotion Analysis</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Temporal multimodal fusion — face + voice + motion</p>
          </div>
        </div>
        {showResult && (
          <button onClick={handleReset} className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium flex items-center gap-2 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            <RotateCcw className="w-4 h-4" /> New Video
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Side */}
        <div className="space-y-4">
          {/* Video Preview */}
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <Video className="w-5 h-5 text-amber-500" /> Video Input
            </h3>

            <div className="relative rounded-xl overflow-hidden bg-gray-900 min-h-[260px] flex items-center justify-center">
              {uploadedFile ? (
                <video ref={videoRef} className="w-full h-[260px] object-cover" playsInline onEnded={() => setPlaying(false)} />
              ) : (
                <div className="text-center py-12">
                  <Film className="w-16 h-16 text-gray-600 mx-auto mb-3" />
                  <p className="text-sm text-gray-400 mb-1">No video uploaded</p>
                  <p className="text-xs text-gray-500">Upload MP4, WebM, or AVI file</p>
                </div>
              )}

              {/* Play overlay */}
              {uploadedFile && (
                <button
                  onClick={togglePlay}
                  className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 hover:opacity-100 transition-opacity"
                >
                  <div className="w-14 h-14 rounded-full bg-white/90 flex items-center justify-center shadow-xl">
                    {playing ? <Square className="w-6 h-6 text-gray-800" /> : <Play className="w-6 h-6 text-gray-800 ml-1" />}
                  </div>
                </button>
              )}
            </div>

            {/* Upload */}
            <label className="flex items-center gap-2 px-4 py-3 mt-4 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 cursor-pointer hover:border-amber-500 transition-colors">
              <Upload className="w-5 h-5 text-gray-400" />
              <span className="text-sm text-gray-600 dark:text-gray-400">{uploadedFile || 'Upload video file (MP4, WebM, AVI)'}</span>
              <input type="file" accept="video/*" className="hidden" onChange={handleFileUpload} />
            </label>

            {/* Analyze */}
            <button
              onClick={handleAnalyze}
              disabled={!uploadedFile || analyzing}
              className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-white font-semibold shadow-lg shadow-amber-500/30 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
            >
              {analyzing ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Processing Frames... {progress}%</>
              ) : (
                <><Layers className="w-5 h-5" /> Analyze Video</>
              )}
            </button>

            {/* Progress bar */}
            {analyzing && (
              <div className="mt-3">
                <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div animate={{ width: `${progress}%` }} className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full" />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-xs text-gray-400">Frame {Math.round(progress * 5.76)}/576</span>
                  <span className="text-xs text-gray-400">{progress}%</span>
                </div>
              </div>
            )}
          </div>

          {/* Video Stats */}
          {uploadedFile && (
            <div className="glass-card p-5 rounded-2xl">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-500" /> Video Properties
              </h4>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(overallResult.stats).map(([key, val]) => (
                  <div key={key} className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50 text-center">
                    <p className="text-xs text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">{String(val)}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Results Side */}
        <AnimatePresence mode="wait">
          {showResult ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className="space-y-4"
            >
              {/* Overall Emotion */}
              <div className="glass-card p-6 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="text-5xl">{emotionEmojis[overallResult.dominantEmotion]}</div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Dominant Emotion (Video)</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{overallResult.dominantEmotion}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="h-2 w-24 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${overallResult.confidence}%` }} className="h-full bg-amber-500 rounded-full" />
                      </div>
                      <span className="text-sm font-bold text-amber-500">{overallResult.confidence}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Emotion Timeline Chart */}
              <div className="glass-card p-5 rounded-2xl">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-amber-500" /> Emotion Timeline (Over Time)
                </h4>
                <ResponsiveContainer width="100%" height={240}>
                  <LineChart data={timelineData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(99,102,241,0.1)" />
                    <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#9ca3af' }} />
                    <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#9ca3af' }} />
                    <Tooltip contentStyle={{ background: 'rgba(17,24,39,0.9)', border: 'none', borderRadius: 12, color: '#fff' }} />
                    <Legend />
                    <Line type="monotone" dataKey="Sadness" stroke={emotionColors.Sadness} strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="Fear" stroke={emotionColors.Fear} strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="Neutral" stroke={emotionColors.Neutral} strokeWidth={2} dot={false} />
                    <Line type="monotone" dataKey="Happiness" stroke={emotionColors.Happiness} strokeWidth={2} dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              {/* Frame-by-frame Analysis */}
              <div className="glass-card p-5 rounded-2xl">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-indigo-500" /> Frame Analysis (Sampled)
                </h4>
                <div className="space-y-1.5 max-h-[220px] overflow-y-auto">
                  {frameAnalysis.map((f) => (
                    <div key={f.frame} className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50 text-xs">
                      <span className="font-mono text-gray-400 w-8">F{f.frame}</span>
                      <span className="text-gray-500 w-10">{f.time}</span>
                      <span className="flex-1 flex items-center gap-1.5">
                        <span>{emotionEmojis[f.emotion]}</span>
                        <span className="font-medium text-gray-900 dark:text-white">{f.emotion}</span>
                      </span>
                      <span className="font-bold text-gray-700 dark:text-gray-300">{f.confidence}%</span>
                      <span className={`w-2 h-2 rounded-full ${f.faceDetected ? 'bg-green-400' : 'bg-red-400'}`} title={f.faceDetected ? 'Face detected' : 'No face'} />
                    </div>
                  ))}
                </div>
              </div>

              {/* Emotion Distribution */}
              <div className="glass-card p-5 rounded-2xl">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <AudioLines className="w-4 h-4 text-violet-500" /> Multimodal Distribution (Face + Audio)
                </h4>
                <ResponsiveContainer width="100%" height={180}>
                  <BarChart data={overallResult.emotionDistribution}>
                    <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#9ca3af' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#9ca3af' }} />
                    <Tooltip contentStyle={{ background: 'rgba(17,24,39,0.9)', border: 'none', borderRadius: 12, color: '#fff' }} />
                    <Bar dataKey="value" radius={[6, 6, 0, 0]}>
                      {overallResult.emotionDistribution.map((entry) => (
                        <Cell key={entry.name} fill={entry.fill} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Model Info */}
              <div className="glass-card p-4 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">Temporal Multimodal Fusion</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Combines frame-by-frame facial analysis (FER-VGG16) with audio emotion (Wav2Vec) and temporal patterns for unified video-level emotion prediction.</p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-12 rounded-2xl flex flex-col items-center justify-center text-center min-h-[400px]">
              <Film className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" />
              <p className="text-gray-500 dark:text-gray-400 font-medium">Upload a video to begin analysis</p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Analyzes facial expressions + audio across all frames</p>
              <div className="mt-6 grid grid-cols-3 gap-3 w-full max-w-xs">
                {['Face Tracking', 'Audio Sync', 'Temporal Fusion'].map((feat) => (
                  <div key={feat} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50 text-center">
                    <p className="text-xs font-medium text-gray-600 dark:text-gray-400">{feat}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
