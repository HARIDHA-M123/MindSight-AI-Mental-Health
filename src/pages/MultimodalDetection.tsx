import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain, Mic, Camera, Video, Type, Upload, Play, Square,
  Loader2, CheckCircle2, AlertCircle, ImagePlus, ScanFace,
  Film, AudioLines, Sparkles, BarChart3, Zap
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar
} from 'recharts';
import { emotionLabels, emotionColors, emotionEmojis } from '../data/mockData';

type Modality = 'text' | 'voice' | 'face' | 'video';

const modalityTabs: { id: Modality; label: string; icon: typeof Brain; color: string; desc: string }[] = [
  { id: 'text', label: 'Text', icon: Type, color: 'from-indigo-500 to-blue-500', desc: 'Type or paste conversation' },
  { id: 'voice', label: 'Voice', icon: Mic, color: 'from-violet-500 to-purple-500', desc: 'Record or upload audio' },
  { id: 'face', label: 'Facial', icon: ScanFace, color: 'from-pink-500 to-rose-500', desc: 'Webcam or image upload' },
  { id: 'video', label: 'Video', icon: Film, color: 'from-amber-500 to-orange-500', desc: 'Video-based emotion analysis' },
];

const mockResults: Record<Modality, { emotion: string; confidence: number; scores: { name: string; value: number }[]; details: Record<string, string | number> }> = {
  text: {
    emotion: 'Sadness',
    confidence: 92,
    scores: [
      { name: 'Sadness', value: 92 }, { name: 'Anxiety', value: 68 },
      { name: 'Fear', value: 45 }, { name: 'Neutral', value: 30 },
      { name: 'Anger', value: 18 }, { name: 'Happiness', value: 8 },
    ],
    details: { model: 'BERT-base-uncased', tokens: 47, inference: '120ms', cause: 'Interview Failure' },
  },
  voice: {
    emotion: 'Anxiety',
    confidence: 87,
    scores: [
      { name: 'Anxiety', value: 87 }, { name: 'Fear', value: 62 },
      { name: 'Sadness', value: 48 }, { name: 'Neutral', value: 35 },
      { name: 'Anger', value: 15 }, { name: 'Happiness', value: 5 },
    ],
    details: { model: 'Wav2Vec 2.0', duration: '12.4s', sampleRate: '16kHz', pitch: 'Elevated', pace: 'Fast' },
  },
  face: {
    emotion: 'Fear',
    confidence: 84,
    scores: [
      { name: 'Fear', value: 84 }, { name: 'Sadness', value: 55 },
      { name: 'Anxiety', value: 72 }, { name: 'Neutral', value: 28 },
      { name: 'Anger', value: 12 }, { name: 'Happiness', value: 4 },
    ],
    details: { model: 'FER-VGG16', faces: 1, landmarks: 68, AU: 'AU1+AU4+AU15', microExpressions: 3 },
  },
  video: {
    emotion: 'Sadness',
    confidence: 91,
    scores: [
      { name: 'Sadness', value: 91 }, { name: 'Fear', value: 58 },
      { name: 'Anxiety', value: 65 }, { name: 'Neutral', value: 22 },
      { name: 'Anger', value: 20 }, { name: 'Happiness', value: 6 },
    ],
    details: { model: 'Multimodal Fusion', frames: 248, faceTracks: 1, audioSync: 'Yes', temporalAnalysis: 'Enabled' },
  },
};

export default function MultimodalDetection() {
  const [activeTab, setActiveTab] = useState<Modality>('text');
  const [textInput, setTextInput] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [result, setResult] = useState<typeof mockResults.text | null>(null);
  const [recording, setRecording] = useState(false);
  const [recordTime, setRecordTime] = useState(0);
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Auto-start camera when Facial tab is selected
  useEffect(() => {
    if (activeTab === 'face' && !capturedImage) {
      let cancelled = false;
      (async () => {
        try {
          setCameraError(null);
          const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user', width: 640, height: 480 } });
          if (!cancelled && videoRef.current) {
            videoRef.current.srcObject = stream;
            setCameraActive(true);
          }
        } catch (err) {
          if (!cancelled) {
            setCameraActive(false);
            setCameraError('Camera access denied. Please allow camera permission and click "Start Webcam" to try again.');
          }
        }
      })();
      return () => {
        cancelled = true;
        if (videoRef.current?.srcObject) {
          (videoRef.current.srcObject as MediaStream).getTracks().forEach((t) => t.stop());
          videoRef.current.srcObject = null;
        }
        setCameraActive(false);
      };
    }
  }, [activeTab]);

  const handleAnalyze = async () => {
    setAnalyzing(true);
    setResult(null);
    await new Promise((r) => setTimeout(r, 2500));
    setResult(mockResults[activeTab]);
    setAnalyzing(false);
  };

  const startRecording = () => {
    setRecording(true);
    setRecordTime(0);
    timerRef.current = setInterval(() => setRecordTime((t) => t + 1), 1000);
  };

  const stopRecording = () => {
    setRecording(false);
    if (timerRef.current) clearInterval(timerRef.current);
    setUploadedFile('audio_recording.wav');
  };

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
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
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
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

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'audio' | 'image' | 'video') => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFile(file.name);
      if (type === 'image') {
        const reader = new FileReader();
        reader.onload = (ev) => setCapturedImage(ev.target?.result as string);
        reader.readAsDataURL(file);
      }
    }
  };

  const formatTime = (s: number) => `${Math.floor(s / 60).toString().padStart(2, '0')}:${(s % 60).toString().padStart(2, '0')}`;

  const hasInput = activeTab === 'text' ? textInput.trim().length > 0 : activeTab === 'face' ? !!capturedImage : !!uploadedFile || recording || cameraActive;

  const radarData = result?.scores.map((s) => ({ subject: s.name, value: s.value, fullMark: 100 }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Multimodal Emotion Detection</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Analyze emotions using Text, Voice, Facial Expressions & Video</p>
          </div>
        </div>
      </div>

      {/* Modality Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {modalityTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => { setActiveTab(tab.id); setResult(null); setUploadedFile(null); setCapturedImage(null); stopCamera(); }}
              className={`flex items-center gap-3 px-5 py-3 rounded-xl transition-all min-w-fit ${isActive ? `bg-gradient-to-r ${tab.color} text-white shadow-lg` : 'bg-white/60 dark:bg-gray-800/60 text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-700 hover:border-primary-300'}`}
            >
              <Icon className="w-5 h-5" />
              <div className="text-left">
                <p className="text-sm font-semibold">{tab.label}</p>
                <p className={`text-xs ${isActive ? 'text-white/80' : 'text-gray-400'}`}>{tab.desc}</p>
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Panel */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-card p-6 rounded-2xl"
        >
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
            {activeTab === 'text' && <><Type className="w-5 h-5 text-indigo-500" /> Text Input</>}
            {activeTab === 'voice' && <><AudioLines className="w-5 h-5 text-violet-500" /> Voice Input</>}
            {activeTab === 'face' && <><ScanFace className="w-5 h-5 text-pink-500" /> Facial Expression</>}
            {activeTab === 'video' && <><Film className="w-5 h-5 text-amber-500" /> Video Analysis</>}
          </h3>

          {/* TEXT INPUT */}
          {activeTab === 'text' && (
            <div className="space-y-4">
              <textarea
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Enter or paste a conversation, message, or thought..."
                className="w-full h-40 p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none text-sm"
              />
              <button
                onClick={() => { setTextInput('I have been feeling really down lately. The interview did not go well and I keep thinking about what I could have done differently. I feel anxious about my future and worried that I may not find another opportunity.'); }}
                className="text-xs text-primary-500 hover:text-primary-600 font-medium"
              >
                Load sample conversation
              </button>
            </div>
          )}

          {/* VOICE INPUT */}
          {activeTab === 'voice' && (
            <div className="space-y-4">
              <div className="flex flex-col items-center gap-4 py-6">
                <button
                  onClick={recording ? stopRecording : startRecording}
                  className={`w-24 h-24 rounded-full flex items-center justify-center transition-all shadow-xl ${recording ? 'bg-red-500 shadow-red-500/30 animate-pulse' : 'bg-gradient-to-br from-violet-500 to-purple-500 shadow-violet-500/30 hover:scale-105'}`}
                >
                  {recording ? <Square className="w-8 h-8 text-white" /> : <Mic className="w-8 h-8 text-white" />}
                </button>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {recording ? `Recording... ${formatTime(recordTime)}` : 'Tap to start recording'}
                </p>
                {/* Waveform */}
                {recording && (
                  <div className="flex items-center gap-1 h-10">
                    {Array.from({ length: 30 }).map((_, i) => (
                      <motion.div
                        key={i}
                        animate={{ height: [8, Math.random() * 32 + 8, 8] }}
                        transition={{ duration: 0.4, repeat: Infinity, delay: i * 0.05 }}
                        className="w-1.5 bg-violet-500 rounded-full"
                      />
                    ))}
                  </div>
                )}
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Or upload audio file</p>
                <label className="flex items-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 cursor-pointer hover:border-primary-500 transition-colors">
                  <Upload className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">{uploadedFile || 'Upload WAV, MP3, OGG'}</span>
                  <input type="file" accept="audio/*" className="hidden" onChange={(e) => handleFileUpload(e, 'audio')} />
                </label>
              </div>
            </div>
          )}

          {/* FACIAL INPUT */}
          {activeTab === 'face' && (
            <div className="space-y-4">
              {/* Webcam */}
              <div className="relative rounded-xl overflow-hidden bg-gray-900 min-h-[240px] flex items-center justify-center">
                {capturedImage ? (
                  <img src={capturedImage} alt="Captured" className="w-full h-60 object-cover" />
                ) : cameraActive || activeTab === 'face' ? (
                  <video ref={videoRef} autoPlay playsInline muted className="w-full h-60 object-cover" />
                ) : null}
                {/* Camera loading / error overlay */}
                {!capturedImage && !cameraActive && (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-900/80">
                    <div className="text-center">
                      {cameraError ? (
                        <>
                          <ScanFace className="w-12 h-12 text-red-400 mx-auto mb-2" />
                          <p className="text-sm text-red-400 mb-2">{cameraError}</p>
                          <button onClick={startCamera} className="px-4 py-2 rounded-lg bg-pink-500 text-white text-sm font-medium hover:bg-pink-600 transition-colors">
                            Retry Camera
                          </button>
                        </>
                      ) : (
                        <>
                          <Loader2 className="w-8 h-8 text-pink-400 animate-spin mx-auto mb-2" />
                          <p className="text-sm text-gray-400">Starting camera...</p>
                        </>
                      )}
                    </div>
                  </div>
                )}
                {/* Face detection overlay */}
                {capturedImage && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="w-32 h-40 border-2 border-green-400 rounded-lg"
                    >
                      <div className="absolute -top-6 left-0 bg-green-500 text-white text-xs px-2 py-0.5 rounded">
                        Face Detected
                      </div>
                    </motion.div>
                  </div>
                )}
                {/* Camera active indicator */}
                {cameraActive && !capturedImage && (
                  <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-black/50 backdrop-blur px-2 py-1 rounded-lg">
                    <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                    <span className="text-xs text-white font-medium">LIVE</span>
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                {!cameraActive && !capturedImage && (
                  <button onClick={startCamera} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-pink-500 to-rose-500 text-white font-medium shadow-lg shadow-pink-500/30 hover:scale-[1.02] transition-all">
                    <Camera className="w-5 h-5" /> Start Webcam
                  </button>
                )}
                {cameraActive && (
                  <>
                    <button onClick={captureImage} className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-green-500 to-emerald-500 text-white font-medium shadow-lg">
                      <Camera className="w-5 h-5" /> Capture
                    </button>
                    <button onClick={stopCamera} className="px-4 py-3 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium">
                      Cancel
                    </button>
                  </>
                )}
                {capturedImage && (
                  <button onClick={() => setCapturedImage(null)} className="flex-1 px-4 py-3 rounded-xl bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-medium">
                    Retake
                  </button>
                )}
              </div>
              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Or upload an image</p>
                <label className="flex items-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 cursor-pointer hover:border-pink-500 transition-colors">
                  <ImagePlus className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">{uploadedFile || 'Upload JPG, PNG'}</span>
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileUpload(e, 'image')} />
                </label>
              </div>
            </div>
          )}

          {/* VIDEO INPUT */}
          {activeTab === 'video' && (
            <div className="space-y-4">
              <div className="relative rounded-xl overflow-hidden bg-gray-900 min-h-[240px] flex items-center justify-center">
                {uploadedFile ? (
                  <div className="text-center py-8">
                    <Film className="w-12 h-12 text-amber-500 mx-auto mb-2" />
                    <p className="text-sm text-white font-medium">{uploadedFile}</p>
                    <p className="text-xs text-gray-400 mt-1">Ready for analysis</p>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Video className="w-12 h-12 text-gray-500 mx-auto mb-2" />
                    <p className="text-sm text-gray-400">Upload a video for analysis</p>
                  </div>
                )}
              </div>
              <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-dashed border-gray-300 dark:border-gray-600 cursor-pointer hover:border-amber-500 transition-colors">
                <Upload className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-600 dark:text-gray-400">{uploadedFile || 'Upload MP4, WebM, AVI'}</span>
                <input type="file" accept="video/*" className="hidden" onChange={(e) => handleFileUpload(e, 'video')} />
              </label>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Face Tracking</p>
                  <p className="text-sm font-semibold text-amber-500">Real-time</p>
                </div>
                <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Audio Sync</p>
                  <p className="text-sm font-semibold text-amber-500">Enabled</p>
                </div>
                <div className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                  <p className="text-xs text-gray-500 dark:text-gray-400">Temporal</p>
                  <p className="text-sm font-semibold text-amber-500">Analysis</p>
                </div>
              </div>
            </div>
          )}

          {/* Analyze Button */}
          <button
            onClick={handleAnalyze}
            disabled={!hasInput || analyzing}
            className="w-full mt-4 py-3 rounded-xl gradient-primary text-white font-semibold shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
          >
            {analyzing ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Analyzing with AI...</>
            ) : (
              <><Zap className="w-5 h-5" /> Analyze {modalityTabs.find((t) => t.id === activeTab)?.label} Input</>
            )}
          </button>
        </motion.div>

        {/* Results Panel */}
        <AnimatePresence mode="wait">
          {result ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {/* Emotion Result */}
              <div className="glass-card p-6 rounded-2xl text-center">
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">Detected Emotion</p>
                <p className="text-5xl mb-2">{emotionEmojis[result.emotion]}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{result.emotion}</p>
                <div className="mt-3 flex items-center justify-center gap-2">
                  <div className="h-2 w-32 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${result.confidence}%` }} className="h-full gradient-primary rounded-full" />
                  </div>
                  <span className="text-sm font-bold text-primary-500">{result.confidence}%</span>
                </div>
              </div>

              {/* Scores Chart */}
              <div className="glass-card p-5 rounded-2xl">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-primary-500" /> Emotion Scores
                </h4>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={result.scores} layout="vertical">
                    <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: '#9ca3af' }} />
                    <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#9ca3af' }} width={70} />
                    <Tooltip contentStyle={{ background: 'rgba(17,24,39,0.9)', border: 'none', borderRadius: 12, color: '#fff' }} />
                    <Bar dataKey="value" radius={[0, 6, 6, 0]}>
                      {result.scores.map((entry) => (
                        <Cell key={entry.name} fill={emotionColors[entry.name] || '#6366f1'} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Radar Chart */}
              <div className="glass-card p-5 rounded-2xl">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <Brain className="w-4 h-4 text-violet-500" /> Emotion Profile
                </h4>
                <ResponsiveContainer width="100%" height={220}>
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: '#9ca3af' }} />
                    <PolarRadiusAxis tick={false} domain={[0, 100]} />
                    <Radar name="Score" dataKey="value" stroke="#6366f1" fill="#6366f1" fillOpacity={0.25} />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              {/* Model Details */}
              <div className="glass-card p-5 rounded-2xl">
                <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-amber-500" /> AI Model Details
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(result.details).map(([key, val]) => (
                    <div key={key} className="p-2 rounded-lg bg-gray-50 dark:bg-gray-800/50">
                      <p className="text-xs text-gray-400 capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                      <p className="text-sm font-semibold text-gray-900 dark:text-white">{String(val)}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass-card p-12 rounded-2xl flex flex-col items-center justify-center text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4">
                <Brain className="w-8 h-8 text-gray-400" />
              </div>
              <p className="text-gray-500 dark:text-gray-400 font-medium">Results will appear here</p>
              <p className="text-sm text-gray-400 dark:text-gray-500 mt-1">Provide input and click Analyze</p>

              {/* Modality Info */}
              <div className="mt-6 grid grid-cols-2 gap-3 w-full max-w-sm">
                {modalityTabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <div key={tab.id} className={`p-3 rounded-xl border ${activeTab === tab.id ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' : 'border-gray-200 dark:border-gray-700'}`}>
                      <Icon className={`w-5 h-5 mx-auto mb-1 ${activeTab === tab.id ? 'text-primary-500' : 'text-gray-400'}`} />
                      <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{tab.label}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Fusion Info Banner */}
      <div className="glass-card p-4 rounded-2xl flex flex-col sm:flex-row items-center gap-4">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center flex-shrink-0">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <h4 className="font-semibold text-gray-900 dark:text-white text-sm">Multimodal Fusion Engine</h4>
          <p className="text-xs text-gray-500 dark:text-gray-400">Combines text (BERT), voice (Wav2Vec), facial (FER-VGG16), and video (Temporal Fusion) models for comprehensive emotion analysis with higher accuracy than any single modality.</p>
        </div>
        <div className="flex gap-2 flex-shrink-0">
          <span className="px-2 py-1 rounded-lg bg-indigo-100 dark:bg-indigo-900/30 text-xs font-medium text-indigo-600 dark:text-indigo-400">BERT</span>
          <span className="px-2 py-1 rounded-lg bg-violet-100 dark:bg-violet-900/30 text-xs font-medium text-violet-600 dark:text-violet-400">Wav2Vec</span>
          <span className="px-2 py-1 rounded-lg bg-pink-100 dark:bg-pink-900/30 text-xs font-medium text-pink-600 dark:text-pink-400">FER</span>
          <span className="px-2 py-1 rounded-lg bg-amber-100 dark:bg-amber-900/30 text-xs font-medium text-amber-600 dark:text-amber-400">Fusion</span>
        </div>
      </div>
    </div>
  );
}
