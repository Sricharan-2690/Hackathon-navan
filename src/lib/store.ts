import { Job, Candidate, AssessmentQuestion } from './types';

const JOBS_KEY = 'hiring_jobs';
const CANDIDATES_KEY = 'hiring_candidates';

export function getJobs(): Job[] {
  const data = localStorage.getItem(JOBS_KEY);
  return data ? JSON.parse(data) : [];
}

export function saveJob(job: Job) {
  const jobs = getJobs();
  jobs.push(job);
  localStorage.setItem(JOBS_KEY, JSON.stringify(jobs));
}

export function getJob(id: string): Job | undefined {
  return getJobs().find(j => j.id === id);
}

export function getCandidates(): Candidate[] {
  const data = localStorage.getItem(CANDIDATES_KEY);
  return data ? JSON.parse(data) : [];
}

export function getCandidatesByJob(jobId: string): Candidate[] {
  return getCandidates().filter(c => c.jobId === jobId);
}

export function saveCandidate(candidate: Candidate) {
  const candidates = getCandidates();
  candidates.push(candidate);
  localStorage.setItem(CANDIDATES_KEY, JSON.stringify(candidates));
}

export function updateCandidate(id: string, updates: Partial<Candidate>) {
  const candidates = getCandidates();
  const idx = candidates.findIndex(c => c.id === id);
  if (idx !== -1) {
    candidates[idx] = { ...candidates[idx], ...updates };
    localStorage.setItem(CANDIDATES_KEY, JSON.stringify(candidates));
  }
}

// Mock AI functions - replace with real Gemini API later
export function mockResumeScore(resumeText: string, job: Job): {
  score: number;
  matching: string[];
  missing: string[];
  reasoning: string;
} {
  const text = resumeText.toLowerCase();
  const matching = job.requiredSkills.filter(s => text.includes(s.toLowerCase()));
  const missing = job.requiredSkills.filter(s => !text.includes(s.toLowerCase()));
  const score = Math.round((matching.length / Math.max(job.requiredSkills.length, 1)) * 10);
  return {
    score: Math.max(score, 1),
    matching,
    missing,
    reasoning: `Matched ${matching.length}/${job.requiredSkills.length} required skills. ${missing.length > 0 ? `Missing: ${missing.join(', ')}.` : 'All skills matched.'}`
  };
}

export function mockGenerateQuestions(job: Job): AssessmentQuestion[] {
  const baseQuestions = [
    `Explain the core concepts behind ${job.requiredSkills[0] || 'this role'} and how you've applied them.`,
    `Describe a challenging problem you solved related to ${job.title}.`,
    `What trade-offs would you consider when designing a system for ${job.shortDescription}?`,
    `How do you stay updated with best practices in ${job.requiredSkills[1] || 'your field'}?`,
    `Walk us through your approach to debugging complex issues.`,
  ];
  return baseQuestions.map((q, i) => ({
    id: `q-${Date.now()}-${i}`,
    question: q,
    transcript: '',
    scores: null,
    reasoning: '',
    fillerWordCount: 0,
  }));
}

export function mockScoreTranscript(question: string, transcript: string): AssessmentQuestion['scores'] & { reasoning: string; fillerWords: number } {
  const words = transcript.split(' ').length;
  const fillers = ['um', 'uh', 'like', 'you know', 'basically', 'actually'];
  const fillerCount = fillers.reduce((c, f) => c + (transcript.toLowerCase().split(f).length - 1), 0);
  const base = Math.min(Math.max(Math.round(words / 10), 3), 9);
  return {
    conceptualDepth: base,
    tradeOffAwareness: Math.max(base - 1, 1),
    technicalCorrectness: base,
    communicationClarity: Math.max(base - fillerCount, 1),
    practicalExperience: Math.max(base - 1, 1),
    reasoning: `Response contained ${words} words with ${fillerCount} filler words. ${words > 20 ? 'Adequate detail provided.' : 'Response was brief.'}`,
    fillerWords: fillerCount,
  };
}
