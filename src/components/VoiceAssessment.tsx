import { useState, useEffect, useRef } from 'react';
import { Candidate, AssessmentQuestion } from '@/lib/types';
import { updateCandidate, mockScoreTranscript } from '@/lib/store';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

interface Props {
  candidate: Candidate;
  onClose: () => void;
  onUpdate: () => void;
}

export default function VoiceAssessment({ candidate, onClose, onUpdate }: Props) {
  const [currentQ, setCurrentQ] = useState(0);
  const [phase, setPhase] = useState<'reading' | 'recording' | 'done'>('reading');
  const [timer, setTimer] = useState(15);
  const [transcript, setTranscript] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [questions, setQuestions] = useState<AssessmentQuestion[]>(candidate.assessmentQuestions);
  const recognitionRef = useRef<any>(null);

  const q = questions[currentQ];

  useEffect(() => {
    if (phase !== 'reading') return;
    if (timer <= 0) {
      setPhase('recording');
      return;
    }
    const t = setTimeout(() => setTimer(prev => prev - 1), 1000);
    return () => clearTimeout(t);
  }, [timer, phase]);

  const startRecording = () => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setTranscript('[Speech API not supported - type your answer below]');
      setIsRecording(true);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';
    let finalT = '';
    recognition.onresult = (e: any) => {
      let interim = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) finalT += e.results[i][0].transcript + ' ';
        else interim += e.results[i][0].transcript;
      }
      setTranscript(finalT + interim);
    };
    recognition.start();
    recognitionRef.current = recognition;
    setIsRecording(true);
  };

  const stopAndScore = () => {
    recognitionRef.current?.stop();
    setIsRecording(false);

    const scored = mockScoreTranscript(q.question, transcript);
    const updatedQ = {
      ...q,
      transcript,
      scores: {
        conceptualDepth: scored.conceptualDepth,
        tradeOffAwareness: scored.tradeOffAwareness,
        technicalCorrectness: scored.technicalCorrectness,
        communicationClarity: scored.communicationClarity,
        practicalExperience: scored.practicalExperience,
      },
      reasoning: scored.reasoning,
      fillerWordCount: scored.fillerWords,
    };

    const newQuestions = [...questions];
    newQuestions[currentQ] = updatedQ;
    setQuestions(newQuestions);

    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setPhase('reading');
      setTimer(15);
      setTranscript('');
    } else {
      // All done - calculate final score
      const allScores = newQuestions.filter(qq => qq.scores).map(qq => {
        const s = qq.scores!;
        return (s.conceptualDepth + s.tradeOffAwareness + s.technicalCorrectness + s.communicationClarity + s.practicalExperience) / 5;
      });
      const avgAssessment = allScores.reduce((a, b) => a + b, 0) / allScores.length;
      const finalScore = Math.round(((candidate.resumeScore || 0) * 0.4 + avgAssessment * 0.6) * 10) / 10;

      updateCandidate(candidate.id, {
        assessmentQuestions: newQuestions,
        round2Status: 'completed',
        finalScore,
      });
      setPhase('done');
      onUpdate();
    }
  };

  if (phase === 'done') {
    return (
      <Dialog open onOpenChange={onClose}>
        <DialogContent>
          <DialogHeader><DialogTitle>Assessment Complete</DialogTitle></DialogHeader>
          <p className="text-muted-foreground">All questions answered and scored.</p>
          <Button onClick={onClose}>Close</Button>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Question {currentQ + 1} of {questions.length}</DialogTitle>
        </DialogHeader>
        <Progress value={((currentQ) / questions.length) * 100} className="mb-4" />

        {phase === 'reading' && (
          <div>
            <p className="text-foreground font-medium mb-4">{q.question}</p>
            <p className="text-sm text-muted-foreground">Question disappears in {timer}s</p>
          </div>
        )}

        {phase === 'recording' && (
          <div>
            <p className="text-sm text-muted-foreground italic mb-4">(Question hidden - answer from memory)</p>
            {!isRecording ? (
              <Button onClick={startRecording}>🎤 Start Recording</Button>
            ) : (
              <div className="space-y-3">
                <p className="text-sm text-foreground">{transcript || 'Listening...'}</p>
                <Button variant="destructive" onClick={stopAndScore}>Stop & Submit</Button>
              </div>
            )}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
