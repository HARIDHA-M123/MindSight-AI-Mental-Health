import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ClipboardList, ChevronRight, ChevronLeft, CheckCircle2, AlertTriangle,
  Brain, Heart, Moon, Users, Activity, Loader2, RotateCcw, TrendingUp
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, RadarChart, PolarGrid, PolarAngleAxis, Radar } from 'recharts';

const SECTIONS = [
  {
    id: 'mood',
    title: 'Mood & Emotions',
    icon: Heart,
    color: 'from-pink-500 to-rose-500',
    questions: [
      { id: 'm1', text: 'How often have you felt sad or down in the past 2 weeks?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Almost Always'] },
      { id: 'm2', text: 'How would you rate your overall mood on a typical day?', options: ['Excellent', 'Good', 'Neutral', 'Poor', 'Very Poor'] },
      { id: 'm3', text: 'Do you experience sudden mood swings without a clear reason?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Almost Always'] },
      { id: 'm4', text: 'How often do you feel anxious or worried?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Almost Always'] },
    ],
  },
  {
    id: 'sleep',
    title: 'Sleep & Energy',
    icon: Moon,
    color: 'from-indigo-500 to-blue-500',
    questions: [
      { id: 's1', text: 'How many hours of sleep do you typically get per night?', options: ['8+ hours', '6-8 hours', '4-6 hours', '2-4 hours', 'Less than 2'] },
      { id: 's2', text: 'How would you rate your sleep quality?', options: ['Excellent', 'Good', 'Fair', 'Poor', 'Very Poor'] },
      { id: 's3', text: 'Do you have trouble falling asleep or staying asleep?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Almost Always'] },
      { id: 's4', text: 'How often do you feel tired or lacking energy during the day?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Almost Always'] },
    ],
  },
  {
    id: 'social',
    title: 'Social & Relationships',
    icon: Users,
    color: 'from-violet-500 to-purple-500',
    questions: [
      { id: 'r1', text: 'How satisfied are you with your current social life?', options: ['Very Satisfied', 'Satisfied', 'Neutral', 'Dissatisfied', 'Very Dissatisfied'] },
      { id: 'r2', text: 'How often do you feel lonely or isolated?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Almost Always'] },
      { id: 'r3', text: 'Do you find it difficult to communicate with others?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Almost Always'] },
      { id: 'r4', text: 'How would you rate your relationship with family/friends?', options: ['Excellent', 'Good', 'Fair', 'Poor', 'Very Poor'] },
    ],
  },
  {
    id: 'stress',
    title: 'Stress & Coping',
    icon: Activity,
    color: 'from-amber-500 to-orange-500',
    questions: [
      { id: 'st1', text: 'How would you rate your current stress level?', options: ['Very Low', 'Low', 'Moderate', 'High', 'Very High'] },
      { id: 'st2', text: 'How well do you cope with daily stressors?', options: ['Very Well', 'Well', 'Moderately', 'Poorly', 'Very Poorly'] },
      { id: 'st3', text: 'Do you experience physical symptoms from stress (headaches, tension)?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Almost Always'] },
      { id: 'st4', text: 'How often do you feel overwhelmed by your responsibilities?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Almost Always'] },
    ],
  },
  {
    id: 'self',
    title: 'Self-Perception',
    icon: Brain,
    color: 'from-emerald-500 to-teal-500',
    questions: [
      { id: 'sp1', text: 'How would you rate your self-esteem?', options: ['Very High', 'High', 'Moderate', 'Low', 'Very Low'] },
      { id: 'sp2', text: 'How often do you have negative thoughts about yourself?', options: ['Never', 'Rarely', 'Sometimes', 'Often', 'Almost Always'] },
      { id: 'sp3', text: 'Do you feel hopeful about the future?', options: ['Always', 'Often', 'Sometimes', 'Rarely', 'Never'] },
      { id: 'sp4', text: 'How satisfied are you with your daily productivity?', options: ['Very Satisfied', 'Satisfied', 'Neutral', 'Dissatisfied', 'Very Dissatisfied'] },
    ],
  },
];

function calculateResults(answers: Record<string, number>) {
  const sectionScores: Record<string, number> = {};
  SECTIONS.forEach((section) => {
    const qAnswers = section.questions.map((q) => answers[q.id] ?? 0);
    const avg = qAnswers.reduce((a, b) => a + b, 0) / qAnswers.length;
    sectionScores[section.id] = Math.round((avg / 4) * 100);
  });
  const allScores = Object.values(sectionScores);
  const overallRisk = Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length);
  const dominantEmotion = overallRisk < 25 ? 'Happy' : overallRisk < 45 ? 'Neutral' : overallRisk < 65 ? 'Anxious' : overallRisk < 80 ? 'Stressed' : 'Depressed';
  const riskLevel = overallRisk < 30 ? 'Low' : overallRisk < 60 ? 'Moderate' : 'High';
  return { sectionScores, overallRisk, dominantEmotion, riskLevel };
}

export default function MentalHealthAssessment() {
  const [started, setStarted] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const section = SECTIONS[currentSection];
  const totalQuestions = SECTIONS.reduce((sum, s) => sum + s.questions.length, 0);
  const answeredCount = Object.keys(answers).length;
  const progress = (answeredCount / totalQuestions) * 100;

  const handleAnswer = (questionId: string, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const isSectionComplete = section.questions.every((q) => answers[q.id] !== undefined);
  const allComplete = SECTIONS.every((s) => s.questions.every((q) => answers[q.id] !== undefined));

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    setLoading(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setAnswers({});
    setCurrentSection(0);
    setStarted(false);
    setSubmitted(false);
  };

  const results = submitted ? calculateResults(answers) : null;

  // Intro screen
  if (!started) {
    return (
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <ClipboardList className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Mental Health Assessment</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Comprehensive wellness questionnaire</p>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 rounded-2xl"
        >
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center mx-auto mb-6">
              <Brain className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">Assess Your Mental Wellness</h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8 leading-relaxed">
              This comprehensive assessment covers 5 key areas of mental health. It takes approximately 5 minutes to complete and helps our AI model provide personalized insights and recommendations.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 mb-8">
              {SECTIONS.map((s) => {
                const Icon = s.icon;
                return (
                  <div key={s.id} className="p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50 border border-gray-200/50 dark:border-gray-700/50">
                    <Icon className="w-6 h-6 text-primary-500 mx-auto mb-2" />
                    <p className="text-xs font-medium text-gray-700 dark:text-gray-300">{s.title}</p>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => setStarted(true)}
                className="px-8 py-3 rounded-xl gradient-primary text-white font-semibold shadow-lg shadow-primary-500/30 hover:shadow-primary-500/50 transition-all flex items-center justify-center gap-2"
              >
                <ClipboardList className="w-5 h-5" /> Start Assessment
              </button>
            </div>

            <div className="mt-6 flex items-center justify-center gap-6 text-sm text-gray-500 dark:text-gray-400">
              <span className="flex items-center gap-1.5"><Activity className="w-4 h-4" /> {totalQuestions} Questions</span>
              <span className="flex items-center gap-1.5"><Moon className="w-4 h-4" /> ~5 Minutes</span>
              <span className="flex items-center gap-1.5"><Brain className="w-4 h-4" /> AI Analysis</span>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Results screen
  if (submitted && results) {
    const barColors = ['#6366f1', '#8b5cf6', '#a855f7', '#f59e0b', '#10b981'];
    const chartData = SECTIONS.map((s, i) => ({
      name: s.title.split(' ')[0],
      score: results.sectionScores[s.id],
      fill: barColors[i],
    }));
    const radarData = SECTIONS.map((s) => ({
      subject: s.title,
      score: results.sectionScores[s.id],
    }));

    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-green-500 to-emerald-500 flex items-center justify-center">
              <CheckCircle2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Assessment Results</h1>
              <p className="text-gray-500 dark:text-gray-400 text-sm">AI-powered mental health analysis</p>
            </div>
          </div>
          <button onClick={handleReset} className="px-4 py-2 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors flex items-center gap-2 text-sm font-medium">
            <RotateCcw className="w-4 h-4" /> Retake
          </button>
        </div>

        {/* Overall Score */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 rounded-2xl">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-indigo-500/10 to-violet-500/10 dark:from-indigo-500/20 dark:to-violet-500/20">
              <p className="text-3xl font-bold text-gradient">{100 - results.overallRisk}%</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Wellness Score</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-pink-500/10 to-rose-500/10 dark:from-pink-500/20 dark:to-rose-500/20">
              <p className="text-3xl font-bold text-gray-900 dark:text-white">{results.dominantEmotion}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Dominant Emotion</p>
            </div>
            <div className={`text-center p-4 rounded-xl ${results.riskLevel === 'Low' ? 'bg-green-500/10 dark:bg-green-500/20' : results.riskLevel === 'Moderate' ? 'bg-amber-500/10 dark:bg-amber-500/20' : 'bg-red-500/10 dark:bg-red-500/20'}`}>
              <p className={`text-3xl font-bold ${results.riskLevel === 'Low' ? 'text-green-600 dark:text-green-400' : results.riskLevel === 'Moderate' ? 'text-amber-600 dark:text-amber-400' : 'text-red-600 dark:text-red-400'}`}>{results.riskLevel}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Risk Level</p>
            </div>
            <div className="text-center p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-teal-500/10 dark:from-emerald-500/20 dark:to-teal-500/20">
              <p className="text-3xl font-bold text-gray-900 dark:text-white flex items-center justify-center gap-1">
                <TrendingUp className="w-7 h-7 text-emerald-500" />
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Improvement Potential</p>
            </div>
          </div>
        </motion.div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }} className="glass-card p-6 rounded-2xl">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Section Scores</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: '#9ca3af' }} />
                <Tooltip contentStyle={{ background: 'rgba(17,24,39,0.9)', border: 'none', borderRadius: 12, color: '#fff' }} />
                <Bar dataKey="score" radius={[6, 6, 0, 0]}>
                  {chartData.map((entry, i) => <Cell key={i} fill={entry.fill} />)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="glass-card p-6 rounded-2xl">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Wellness Radar</h3>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e5e7eb" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: '#9ca3af' }} />
                <Radar name="Score" dataKey="score" stroke="#6366f1" fill="#6366f1" fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Section Details */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="glass-card p-6 rounded-2xl">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Detailed Breakdown</h3>
          <div className="space-y-4">
            {SECTIONS.map((s) => {
              const Icon = s.icon;
              const score = results.sectionScores[s.id];
              const level = score < 30 ? 'Good' : score < 60 ? 'Needs Attention' : 'Concern';
              const levelColor = score < 30 ? 'text-green-500' : score < 60 ? 'text-amber-500' : 'text-red-500';
              return (
                <div key={s.id} className="flex items-center gap-4 p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-medium text-gray-900 dark:text-white">{s.title}</span>
                      <span className={`text-xs font-semibold ${levelColor}`}>{level}</span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <motion.div initial={{ width: 0 }} animate={{ width: `${score}%` }} transition={{ duration: 1, delay: 0.5 }} className={`h-full rounded-full bg-gradient-to-r ${s.color}`} />
                    </div>
                  </div>
                  <span className="text-sm font-bold text-gray-900 dark:text-white w-12 text-right">{score}%</span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* AI Recommendations */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="glass-card p-6 rounded-2xl">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-primary-500" />
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">AI Recommendations</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              'Practice daily mindfulness meditation for 10-15 minutes',
              'Establish a consistent sleep schedule (7-8 hours)',
              'Engage in physical activity at least 3x per week',
              'Schedule regular social interactions with close friends',
              'Journal your thoughts and emotions each evening',
              'Consider speaking with a mental health professional',
            ].map((rec, i) => (
              <div key={i} className="flex items-start gap-2 p-3 rounded-lg bg-indigo-50 dark:bg-indigo-900/20">
                <CheckCircle2 className="w-4 h-4 text-primary-500 mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-700 dark:text-gray-300">{rec}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  // Questionnaire
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
            <ClipboardList className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Mental Health Assessment</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Section {currentSection + 1} of {SECTIONS.length}: {section.title}</p>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="glass-card p-4 rounded-2xl">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Overall Progress</span>
          <span className="text-sm font-bold text-primary-500">{answeredCount}/{totalQuestions} answered</span>
        </div>
        <div className="h-2.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div animate={{ width: `${progress}%` }} transition={{ duration: 0.4 }} className="h-full gradient-primary rounded-full" />
        </div>
        {/* Section tabs */}
        <div className="flex gap-2 mt-3">
          {SECTIONS.map((s, i) => {
            const Icon = s.icon;
            const complete = s.questions.every((q) => answers[q.id] !== undefined);
            return (
              <button
                key={s.id}
                onClick={() => setCurrentSection(i)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${i === currentSection ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/30' : complete ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}
              >
                {complete ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Icon className="w-3.5 h-3.5" />}
                <span className="hidden sm:inline">{s.title.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Questions */}
      <AnimatePresence mode="wait">
        <motion.div
          key={section.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3 }}
          className="space-y-4"
        >
          {section.questions.map((q, qi) => (
            <div key={q.id} className="glass-card p-5 rounded-2xl">
              <p className="text-sm font-semibold text-gray-900 dark:text-white mb-3">
                <span className="text-primary-500 mr-2">Q{qi + 1}.</span>{q.text}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                {q.options.map((opt, oi) => (
                  <button
                    key={oi}
                    onClick={() => handleAnswer(q.id, oi)}
                    className={`px-3 py-2.5 rounded-xl text-xs font-medium transition-all border ${answers[q.id] === oi
                      ? 'bg-primary-500 text-white border-primary-500 shadow-lg shadow-primary-500/30'
                      : 'bg-gray-50 dark:bg-gray-800/50 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-primary-300 dark:hover:border-primary-600'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentSection(Math.max(0, currentSection - 1))}
          disabled={currentSection === 0}
          className="px-5 py-2.5 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 font-medium disabled:opacity-40 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all flex items-center gap-2"
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>

        {currentSection < SECTIONS.length - 1 ? (
          <button
            onClick={() => setCurrentSection(currentSection + 1)}
            disabled={!isSectionComplete}
            className="px-5 py-2.5 rounded-xl gradient-primary text-white font-medium disabled:opacity-40 shadow-lg shadow-primary-500/30 transition-all flex items-center gap-2"
          >
            Next <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            disabled={!allComplete || loading}
            className="px-6 py-2.5 rounded-xl gradient-primary text-white font-medium disabled:opacity-40 shadow-lg shadow-primary-500/30 transition-all flex items-center gap-2"
          >
            {loading ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> Analyzing...</>
            ) : (
              <><CheckCircle2 className="w-4 h-4" /> Submit Assessment</>
            )}
          </button>
        )}
      </div>

      {/* Warning */}
      {!allComplete && (
        <div className="flex items-center gap-2 p-3 rounded-lg bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
          <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
          <p className="text-xs text-amber-600 dark:text-amber-400">Please answer all questions in all sections before submitting.</p>
        </div>
      )}
    </div>
  );
}
