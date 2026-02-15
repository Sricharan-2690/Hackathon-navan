import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Job, Candidate } from '@/lib/types';
import { saveCandidate, getJob, mockResumeScore } from '@/lib/store';
import { toast } from '@/hooks/use-toast';

interface Props {
  job: Job;
  onClose: () => void;
}

export default function ApplyDialog({ job, onClose }: Props) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [fileName, setFileName] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name);
    const text = await file.text();
    setResumeText(text);
  };

  const handleSubmit = () => {
    if (!name || !email || !resumeText) {
      toast({ title: 'Please fill all required fields', variant: 'destructive' });
      return;
    }
    setSubmitting(true);

    const result = mockResumeScore(resumeText, job);

    const candidate: Candidate = {
      id: `c-${Date.now()}`,
      jobId: job.id,
      name,
      email,
      phone,
      resumeText,
      resumeFileName: fileName,
      appliedAt: new Date().toISOString(),
      resumeScore: result.score,
      matchingSkills: result.matching,
      missingSkills: result.missing,
      aiReasoning: result.reasoning,
      round1Status: 'pending',
      assessmentQuestions: [],
      round2Status: 'not_started',
      finalScore: null,
      finalStatus: 'pending',
    };

    saveCandidate(candidate);
    toast({ title: 'Application submitted!' });
    setSubmitting(false);
    onClose();
  };

  return (
    <Dialog open onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Apply for {job.title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <Label>Name *</Label>
            <Input value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div>
            <Label>Email *</Label>
            <Input type="email" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
          <div>
            <Label>Phone</Label>
            <Input value={phone} onChange={e => setPhone(e.target.value)} />
          </div>
          <div>
            <Label>Resume (PDF) *</Label>
            <Input type="file" accept=".pdf" onChange={handleFile} />
            {fileName && <p className="text-sm text-muted-foreground mt-1">{fileName}</p>}
          </div>
          <Button onClick={handleSubmit} disabled={submitting} className="w-full">
            {submitting ? 'Submitting...' : 'Submit Application'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
