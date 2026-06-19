import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ScanFace, Camera, Upload, Loader2, RotateCcw,
  ImagePlus, Eye, Activity, Crosshair, Sparkles
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  PieChart, Pie
} from 'recharts';
import { emotionColors, emotionEmojis } from '../data/mockData';

const faceLandmarks = [
  { label: 'Left Eyebrow', x: 32, y: 28, value: 'Raised' },
  { label: 'Right Eyebrow', x: 62, y: 28, value: 'Raised' },
  { label: 'Left Eye', x: 30, y: 42, value: 'Wide Open' },
  { label: 'Right Eye', x: 64, y: 42, value: 'Wide Open' },
  { label: 'Nose', x: 47, y: 55, value: 'Neutral' },
  { label: 'Mouth', x: 47, y: 72, value: 'Downturned' },
  { label: 'Jaw', x: 47, y: 85, value: 'Tense' },
];

const actionUnits = [
  { code: 'AU1', name: 'Inner Brow Raiser', intensity: 78, emotion: 'Sadness' },
  { code: 'AU4', name: 'Brow Lowerer', intensity: 65, emotion: 'Anger/Fear' },
  { code: 'AU6', name: 'Cheek Raiser', intensity: 22, emotion: 'Happiness' },
  { code: 'AU12', name: 'Lip Corner Puller', intensity: 15, emotion: 'Happiness' },
  { code: 'AU15', name: 'Lip Corner Depressor', intensity: 72, emotion: 'Sadness' },
  { code: 'AU20', name: 'Lip Stretcher', intensity: 45, emotion: 'Fear' },
  { code: 'AU25', name: 'Lips Part', intensity: 55, emotion: 'Surprise' },
];

const analysisResult = {
  emotion: 'Sadness',
  confidence: 86,
  secondaryEmotion: 'Fear',
  secondaryConfidence: 52,
  scores: [
    { name: 'Sadness', value: 86 }, { name: 'Fear', value: 52 },
    { name: 'Anxiety', value: 48 }, { name: 'Neutral', value: 25 },
    { name: 'Anger', value: 18 }, { name: 'Surprise', value: 12 },
    { name: 'Happiness', value: 5 }, { name: 'Disgust', value: 3 },
  ],
  facialMetrics: {
    eyeOpenness: '78%',
    browPosition: 'Raised',
    mouthCurvature: '-0.42',
    faceTilt: 'Slight downward',
    microExpressions: 4,
    gazeDirection: 'Downward',
  },
};

export default function FacialDetection() {
  const [cameraActive, setCameraActive] = useState(false);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 640, height: 480 } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setCameraActive(true);
      }
    } catch {
      setCameraActive(false);
    }
  };

  const captureImage = () => {
    if (videoRef.current) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth || 640;
      canvas.height = videoRef.current.videoHeight || 480;
      canvas.getContext('2d')?.drawImage(videoRef.current, 0, 0);
      setCapturedImage(canvas.toDataURL('image/png'));
      stopCamera();
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) {
      (videoRef.current.srcObject as MediaStream).getTracks().forEach((t) => t.stop());
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setCapturedImage(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setShowResult(false);
    await new Promise((r) => setTimeout(r, 2500));
    setAnalyzing(false);
    setShowResult(true);
  };

  const handleReset = () => {
    setCapturedImage(null);
    setShowResult(false);
    setAnalyzing(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center">
            <ScanFace className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Facial Expression Analysis</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">AI-powered facial emotion recognition using FER-VGG16</p>
          </div>
        </div>
        {showResult && (
          <button onClick={handleReset} className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm font-medium flex items-center gap-2 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            <RotateCcw className="w-4 h-4" /> New Analysis
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Side */}
        <div className="space-y-4">
          <div className="glass-card p-6 rounded-2xl">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Face Input</h3>

            {/* Camera/Image area */}
            <div className="relative rounded-xl overflow-hidden bg-gray-900 min-h-[300px] flex items-center justify-center">
              {capturedImage ? (
                <>
                  <img src={capturedImage} alt="Captured face" className="w-full h-[300px] object-cover" />
                  {/* Face bounding box overlay */}
                  {showResult && (
                    <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="absolute inset-0 flex items-center justify-center">
                      <div className="relative w-40 h-48 border-2 border-green-400 rounded-lg">
                        <span className="absolute -top-6 left-0 bg-green-500 text-white text-xs px-2 py-0.5 rounded font-medium">Face Detected — 98.2%</span>
                        {/* Landmark dots */}
                        {faceLandmarks.map((lm) => (
                          <div
                            key={lm.label}
                            className="absolute w-2 h-2 rounded-full bg-yellow-400 border border-yellow-600"
                            style={{ left: `${lm.x}%`, top: `${lm.y}%`, transform: 'translate(-50%, -50%)' }}
                            title={`${lm.label}: ${lm.value}`}
                          />
                        ))}
                      </div>
                    </motion.div>
                  )}
                </>
              ) : cameraActive ? (
                <video ref={videoRef} autoPlay playsInline muted className="w-full h-[300px] object-cover" />
              ) : (
                <div className="text-center py-12">
                  <ScanFace className="w-16 h-16 text-gray-600 mx-auto mb-3" />
                  <p className="text-sm text-gray-400 mb-1">No face captured yet</p>
                  <p className="text-xs text-gray-500">Use webcam or upload an image</p>
                </div>
              )}
            </div>

            {/* Controls */}
            <div className="flex gap-2 mt-4">
              {!cameraActive && !capturedImage && (
                <>
                  <button onClick={startCamera} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-medium shadow-lg shadow-pink-500/30 hover:scale-[1.02] transition-all">
                    <Camera className="w-5 h-5" /> Start Webcam
                  </button>
                </>
              )}
              {cameraActive && (
                <>
                  <button onClick={captureImage} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium shadow-lg">
                    <Camera className="w-5 h-5" /> Capture Photo
                  </button>
                  <button onClick={stopCamera} className="px-4 py-3 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium">
                    Cancel
                  </button>
                </>
              )}
              {capturedImage && !cameraActive && (
                <button onClick={handleReset} className="flex-1 px-4 py-3 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium">
                  Retake
                </button>
              )}
            </div>

            {/* Upload */}
            {!cameraActive && (
              <label className="flex items-center gap-2 px-4 py-3 mt-3 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 cursor-pointer hover:border-pink-500 transition-colors">
                <ImagePlus className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Upload face image (JPG, PNG)</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleFileUpload} />
              </label>
            )}

            {/* Analyze */}
            <button
              onClick={handleAnalyze}
              disabled={!capturedImage || analyzing}
              className="w-full mt-4 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-semibold shadow-lg shadow-pink-500/30 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
            >
              {analyzing ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing Facial Expression...</>
              ) : (
                <><ScanFace className="w-5 h-5" /> Analyze Expression</>
              )}
            </button>
          </div>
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
              {/* Emotion Result */}
              <div className="glass-card p-6 rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="text-5xl">{emotionEmojis[analysisResult.emotion]}</div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Primary Emotion</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{analysisResult.emotion}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="h-2 w-24 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${analysisResult.confidence}%` }} className="h-full bg-pink-500 rounded-full" />
                      </div>
                      <span className="text-sm font-bold text-pink-500">{analysisResult.confidence}%</span>
                    </div>
                  </div>
                  <div className="ml-auto text-right">
                    <p className="text-xs text-gray-500 dark:text-gray-400">Secondary</p>
                    <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">{emotionEmojis[analysisResult.secondaryEmotion]} {analysisResult.secondaryEmotion}</p>
                    <span className="text-sm text-gray-400">{analysisResult.secondaryConfidence}%</span>
                  </div>
                </div>
              </div>

              {/* Emotion Scores */}
              <div className="glass-card p-5 rounded-2xl">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4 text-pink-500" /> Emotion Scores
                </h4>
                <ResponsiveContainer width="100%" height={220}>
                  <BarChart data={analysisResult.scores} layout="vertical">
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#9ca3af' }} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#9ca3af' }} width={70} />
                    <Tooltip contentStyle={{ background: 'rgba(17,24,39,0.9)', border: 'none', borderRadius: 12, color: '#fff' }} />
                    <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                      {analysisResult.scores.map((entry) => (
                        <Cell key={entry.name} fill={emotionColors[entry.name] || '#6366f1'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Action Units */}
              <div className="glass-card p-5 rounded-2xl">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <Crosshair className="w-4 h-4 text-amber-500" /> Facial Action Units (FACS)
                </h4>
                <div className="space-y-2">
                  {actionUnits.map((au) => (
                    <div key={au.code} className="flex items-center gap-3 p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                      <span className="text-xs font-mono font-bold text-amber-500 w-10">{au.code}</span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs text-gray-700 dark:text-gray-300">{au.name}</span>
                          <span className="text-xs text-gray-400">{au.emotion}</span>
                        </div>
                        <div className="h-1.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${au.intensity}%` }} className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full" />
                        </div>
                      </div>
                      <span className="text-xs font-bold text-gray-600 dark:text-gray-400 w-8 text-right">{au.intensity}%</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Facial Metrics */}
              <div className="glass-card p-5 rounded-2xl">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <Eye className="w-4 h-4 text-indigo-500" /> Facial Metrics
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(analysisResult.facialMetrics).map(([key, val]) => (
                    <div key={key} className="p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                      <p className="text-xs text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white mt-0.5">{String(val)}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Model Info */}
              <div className="glass-card p-4 rounded-2xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-rose-500 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">FER-VGG16 Model</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">68 facial landmarks, 7 Action Units, micro-expression detection. Trained on AffectNet + FER2013 datasets.</p>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass-card p-12 rounded-2xl flex flex-col items-center justify-center text-center min-h-[400px]">
              <ScanFace className="w-16 h-16 text-gray-300 dark:text-gray-600 mb-4" />
              <p className="text-gray-500 dark:text-gray-400 font-medium">Capture or upload a face to analyze</p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Supports webcam capture and image upload</p>
              <div className="mt-6 grid grid-cols-3 gap-3 w-full max-w-xs">
                {['Landmarks', 'Action Units', 'Micro-Expressions'].map((feat) => (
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
