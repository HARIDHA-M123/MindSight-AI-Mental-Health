// Emotion Detection Results
export const emotionLabels = ['Happiness', 'Sadness', 'Anger', 'Fear', 'Surprise', 'Disgust', 'Neutral', 'Anxiety'];

export const emotionEmojis: Record<string, string> = {
  Happiness: '😊', Sadness: '😢', Anger: '😠', Fear: '😨',
  Surprise: '😲', Disgust: '🤢', Neutral: '😐', Anxiety: '😰',
};

export const emotionColors: Record<string, string> = {
  Happiness: '#10B981', Sadness: '#6366F1', Anger: '#EF4444', Fear: '#F59E0B',
  Surprise: '#8B5CF6', Disgust: '#F97316', Neutral: '#6B7280', Anxiety: '#EC4899',
};

// Dashboard stats
export const dashboardStats = {
  mentalHealthIndex: 72,
  currentEmotion: 'Neutral',
  riskScore: 35,
  emotionalStability: 68,
  weeklyTrend: 'Improving',
  moodImprovement: 12,
};

// Emotion distribution for pie chart
export const emotionDistribution = [
  { name: 'Happiness', value: 28, fill: '#10B981' },
  { name: 'Sadness', value: 18, fill: '#6366F1' },
  { name: 'Neutral', value: 22, fill: '#6B7280' },
  { name: 'Anxiety', value: 14, fill: '#EC4899' },
  { name: 'Fear', value: 10, fill: '#F59E0B' },
  { name: 'Anger', value: 5, fill: '#EF4444' },
  { name: 'Surprise', value: 3, fill: '#8B5CF6' },
];

// Risk trend data
export const riskTrendData = [
  { date: 'Mon', score: 42, level: 'Medium' },
  { date: 'Tue', score: 38, level: 'Low' },
  { date: 'Wed', score: 55, level: 'Medium' },
  { date: 'Thu', score: 62, level: 'High' },
  { date: 'Fri', score: 48, level: 'Medium' },
  { date: 'Sat', score: 35, level: 'Low' },
  { date: 'Sun', score: 30, level: 'Low' },
];

// Cause distribution
export const causeDistribution = [
  { name: 'Career Stress', count: 12, fill: '#6366F1' },
  { name: 'Academic Pressure', count: 9, fill: '#8B5CF6' },
  { name: 'Relationship Issues', count: 7, fill: '#EC4899' },
  { name: 'Financial Worry', count: 5, fill: '#F59E0B' },
  { name: 'Health Concerns', count: 4, fill: '#10B981' },
  { name: 'Social Isolation', count: 3, fill: '#06B6D4' },
];

// Weekly emotion heatmap
export const weeklyEmotionData = [
  { day: 'Mon', Happiness: 6, Sadness: 2, Anger: 1, Fear: 0, Anxiety: 3 },
  { day: 'Tue', Happiness: 7, Sadness: 1, Anger: 0, Fear: 1, Anxiety: 2 },
  { day: 'Wed', Happiness: 2, Sadness: 6, Anger: 2, Fear: 3, Anxiety: 5 },
  { day: 'Thu', Happiness: 1, Sadness: 7, Anger: 3, Fear: 4, Anxiety: 6 },
  { day: 'Fri', Happiness: 3, Sadness: 4, Anger: 1, Fear: 5, Anxiety: 4 },
  { day: 'Sat', Happiness: 8, Sadness: 1, Anger: 0, Fear: 1, Anxiety: 1 },
  { day: 'Sun', Happiness: 9, Sadness: 0, Anger: 0, Fear: 0, Anxiety: 0 },
];

// Recent analyses
export const recentAnalyses = [
  { id: 1, date: '2025-01-15', time: '10:30 AM', emotion: 'Sadness', confidence: 92, cause: 'Interview Failure', risk: 'Medium' },
  { id: 2, date: '2025-01-14', time: '02:15 PM', emotion: 'Happiness', confidence: 88, cause: 'Family Gathering', risk: 'Low' },
  { id: 3, date: '2025-01-13', time: '09:45 AM', emotion: 'Anxiety', confidence: 85, cause: 'Academic Deadline', risk: 'Medium' },
  { id: 4, date: '2025-01-12', time: '06:30 PM', emotion: 'Fear', confidence: 79, cause: 'Health Concerns', risk: 'High' },
  { id: 5, date: '2025-01-11', time: '11:00 AM', emotion: 'Neutral', confidence: 75, cause: 'Daily Routine', risk: 'Low' },
];

// Cause detection examples
export const causeExamples = [
  {
    emotion: 'Sadness',
    cause: 'Interview Failure',
    category: 'Career Stress',
    explanation: 'Interview rejection has triggered feelings of sadness and self-doubt. The user may be questioning their professional abilities and worth.',
    confidence: 92,
  },
  {
    emotion: 'Anxiety',
    cause: 'Academic Deadline',
    category: 'Academic Pressure',
    explanation: 'Upcoming assignment deadlines are causing significant stress and anxiety. The user feels overwhelmed by the workload.',
    confidence: 87,
  },
  {
    emotion: 'Anger',
    cause: 'Relationship Conflict',
    category: 'Relationship Issues',
    explanation: 'A disagreement with a close person has triggered anger and frustration. Communication breakdown is the primary factor.',
    confidence: 84,
  },
  {
    emotion: 'Fear',
    cause: 'Financial Instability',
    category: 'Financial Worry',
    explanation: 'Uncertainty about financial future is causing fear and distress. The user is concerned about meeting basic expenses.',
    confidence: 81,
  },
];

// Recommendations data
export const recommendationsData: Record<string, { cause: string; recommendations: string[]; priority: string }[]> = {
  'Career Stress': [
    { cause: 'Interview Failure', recommendations: ['Practice mock interviews with peers', 'Improve resume and portfolio', 'Seek career counseling services', 'Build confidence through small wins', 'Join professional networking groups'], priority: 'High' },
    { cause: 'Job Uncertainty', recommendations: ['Update professional skills', 'Explore alternative career paths', 'Build emergency savings', 'Connect with mentors'], priority: 'Medium' },
  ],
  'Academic Pressure': [
    { cause: 'Academic Deadline', recommendations: ['Create structured study schedule', 'Use Pomodoro technique (25min focus)', 'Take regular breaks every hour', 'Meet with academic mentor', 'Join study groups for support'], priority: 'High' },
    { cause: 'Exam Stress', recommendations: ['Start revision early', 'Practice past papers', 'Maintain healthy sleep schedule', 'Use relaxation techniques'], priority: 'High' },
  ],
  'Relationship Issues': [
    { cause: 'Relationship Conflict', recommendations: ['Practice open communication', 'Try mindfulness exercises', 'Seek emotional support from friends', 'Consider professional counseling', 'Write feelings in a journal'], priority: 'Medium' },
    { cause: 'Social Isolation', recommendations: ['Join social clubs or groups', 'Schedule regular calls with friends', 'Volunteer in community', 'Practice social skills'], priority: 'Medium' },
  ],
  'Financial Worry': [
    { cause: 'Financial Instability', recommendations: ['Create a monthly budget', 'Seek financial counseling', 'Explore scholarship opportunities', 'Consider part-time work options'], priority: 'High' },
  ],
  'Health Concerns': [
    { cause: 'Health Anxiety', recommendations: ['Schedule regular check-ups', 'Practice meditation daily', 'Exercise 30 minutes daily', 'Maintain balanced nutrition'], priority: 'Medium' },
  ],
};

// AI Insights data
export const aiInsights = {
  emotionPatterns: [
    'User experienced sadness for 5 consecutive days during the work week.',
    'Happiness peaks observed on weekends, suggesting work-related stress.',
    'Anxiety levels spike around academic deadlines (mid-month pattern).',
    'Overall positive emotion trend improving by 12% this month.',
  ],
  causePatterns: [
    'Career-related stress is the dominant cause (38% of all detections).',
    'Academic pressure peaks during exam seasons.',
    'Relationship issues correlate with increased anger and sadness.',
    'Financial worries show a cyclical monthly pattern.',
  ],
  behaviorTrends: [
    'User tends to express emotions more in the evening hours.',
    'Text-based conversations show higher emotion intensity than voice.',
    'Emotional regulation improving with consistent usage of recommendations.',
  ],
  riskEvolution: [
    { month: 'Oct', risk: 45 },
    { month: 'Nov', risk: 52 },
    { month: 'Dec', risk: 48 },
    { month: 'Jan', risk: 35 },
  ],
  summary: 'Based on 30 days of analysis, the user shows moderate emotional health with improving trends. Primary concerns are career-related stress and academic pressure. Recommended focus areas: stress management, career planning, and maintaining social connections.',
  predictions: [
    'Risk level expected to remain LOW if current improvement trend continues.',
    'Academic stress may increase during upcoming exam period (Feb).',
    'Recommend proactive stress management before known trigger periods.',
  ],
};

// Emotion timeline data
export const dailyTimeline = [
  { date: '2025-01-09', emotion: 'Happiness', intensity: 7, note: 'Good day at work' },
  { date: '2025-01-10', emotion: 'Happiness', intensity: 8, note: 'Family dinner' },
  { date: '2025-01-11', emotion: 'Neutral', intensity: 5, note: 'Regular day' },
  { date: '2025-01-12', emotion: 'Sadness', intensity: 6, note: 'Missed old friends' },
  { date: '2025-01-13', emotion: 'Anxiety', intensity: 7, note: 'Project deadline' },
  { date: '2025-01-14', emotion: 'Fear', intensity: 8, note: 'Health concern' },
  { date: '2025-01-15', emotion: 'Sadness', intensity: 9, note: 'Interview rejection' },
];

export const weeklyTimeline = [
  { week: 'Week 1', dominantEmotion: 'Happiness', avgIntensity: 6.5, sessions: 12 },
  { week: 'Week 2', dominantEmotion: 'Anxiety', avgIntensity: 7.2, sessions: 15 },
  { week: 'Week 3', dominantEmotion: 'Sadness', avgIntensity: 7.8, sessions: 18 },
  { week: 'Week 4', dominantEmotion: 'Neutral', avgIntensity: 5.5, sessions: 10 },
];

export const monthlyTimeline = [
  { month: 'Aug', dominantEmotion: 'Neutral', avgRisk: 42, sessions: 45 },
  { month: 'Sep', dominantEmotion: 'Anxiety', avgRisk: 55, sessions: 52 },
  { month: 'Oct', dominantEmotion: 'Sadness', avgRisk: 48, sessions: 48 },
  { month: 'Nov', dominantEmotion: 'Happiness', avgRisk: 38, sessions: 55 },
  { month: 'Dec', dominantEmotion: 'Happiness', avgRisk: 35, sessions: 60 },
  { month: 'Jan', dominantEmotion: 'Neutral', avgRisk: 32, sessions: 42 },
];

// Risk assessment data
export const riskAssessment = {
  currentScore: 35,
  currentLevel: 'Low',
  mentalHealthIndex: 72,
  historicalData: [
    { date: '2024-10', score: 45, level: 'Medium' },
    { date: '2024-11', score: 52, level: 'Medium' },
    { date: '2024-12', score: 48, level: 'Medium' },
    { date: '2025-01', score: 35, level: 'Low' },
  ],
  factors: [
    { name: 'Emotional Stability', score: 68, weight: 0.25 },
    { name: 'Stress Level', score: 42, weight: 0.20 },
    { name: 'Social Support', score: 75, weight: 0.15 },
    { name: 'Sleep Quality', score: 60, weight: 0.15 },
    { name: 'Physical Activity', score: 55, weight: 0.10 },
    { name: 'Coping Skills', score: 70, weight: 0.15 },
  ],
};

// Voice emotion data
export const voiceAnalysisSample = {
  emotion: 'Sadness',
  confidence: 89,
  transcript: 'I have been feeling really down lately. The interview did not go well and I keep thinking about what I could have done differently.',
  voiceMarkers: {
    pitch: 'Low',
    pace: 'Slow',
    volume: 'Soft',
    tone: 'Flat',
  },
  stressIndicators: {
    vocalTension: 72,
    speechRate: 45,
    pauseFrequency: 'High',
    breathinessLevel: 65,
  },
};

// Email History Data
export const emailHistory = [
  { id: 'EM-001', recipient: 'user@research.edu', reportId: 'RPT-2025-015', subject: 'Mental Health Analysis Report', status: 'Delivered', sentAt: '2025-01-15 10:30 AM', type: 'report' },
  { id: 'EM-002', recipient: 'therapist@hospital.com', reportId: 'RPT-2025-014', subject: 'Mental Health Analysis Report', status: 'Delivered', sentAt: '2025-01-14 02:15 PM', type: 'report' },
  { id: 'EM-003', recipient: 'user@research.edu', reportId: '-', subject: 'Mental Health Risk Alert', status: 'Delivered', sentAt: '2025-01-13 09:00 AM', type: 'alert' },
  { id: 'EM-004', recipient: 'user@research.edu', reportId: '-', subject: 'Weekly Mental Health Summary', status: 'Delivered', sentAt: '2025-01-12 08:00 AM', type: 'summary' },
  { id: 'EM-005', recipient: 'counselor@university.edu', reportId: 'RPT-2025-013', subject: 'Mental Health Analysis Report', status: 'Failed', sentAt: '2025-01-11 11:45 AM', type: 'report' },
  { id: 'EM-006', recipient: 'user@research.edu', reportId: '-', subject: 'New Recommendations Available', status: 'Delivered', sentAt: '2025-01-10 03:30 PM', type: 'recommendation' },
  { id: 'EM-007', recipient: 'user@research.edu', reportId: '-', subject: 'Monthly Progress Report', status: 'Delivered', sentAt: '2025-01-01 09:00 AM', type: 'summary' },
  { id: 'EM-008', recipient: 'therapist@hospital.com', reportId: '-', subject: 'Mental Health Risk Alert', status: 'Pending', sentAt: '2025-01-15 04:00 PM', type: 'alert' },
];

// Email notification settings
export const emailNotificationDefaults = {
  weeklySummary: true,
  riskAlerts: true,
  monthlyReport: true,
  recommendationUpdates: true,
  aiInsightAlerts: false,
};
