export interface Job {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  requiredSkills: string[];
  preferredKeywords: string[];
  skillWeightage: Record<string, number>;
  createdAt: string;
}

export interface Candidate {
  id: string;
  jobId: string;
  name: string;
  email: string;
  phone: string;
  resumeText: string;
  resumeFileName: string;
  appliedAt: string;
  // Round 1 - Resume screening
  resumeScore: number | null;
  matchingSkills: string[];
  missingSkills: string[];
  aiReasoning: string;
  round1Status: 'pending' | 'qualified' | 'rejected';
  // Round 2 - Voice assessment
  assessmentQuestions: AssessmentQuestion[];
  round2Status: 'pending' | 'not_started' | 'in_progress' | 'completed' | 'qualified' | 'rejected';
  // Final
  finalScore: number | null;
  finalStatus: 'pending' | 'hired' | 'rejected';
}

export interface AssessmentQuestion {
  id: string;
  question: string;
  transcript: string;
  scores: {
    conceptualDepth: number;
    tradeOffAwareness: number;
    technicalCorrectness: number;
    communicationClarity: number;
    practicalExperience: number;
  } | null;
  reasoning: string;
  fillerWordCount: number;
}
