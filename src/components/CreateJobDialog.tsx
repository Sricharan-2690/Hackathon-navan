import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Job } from '@/lib/types';
import { saveJob } from '@/lib/store';
import { toast } from '@/hooks/use-toast';

interface Props {
  onCreated: () => void;
}

export default function CreateJobDialog({ onCreated }: Props) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [shortDesc, setShortDesc] = useState('');
  const [description, setDescription] = useState('');
  const [skills, setSkills] = useState('');
  const [keywords, setKeywords] = useState('');

  const handleCreate = () => {
    if (!title || !description || !skills) {
      toast({ title: 'Fill required fields', variant: 'destructive' });
      return;
    }
    const job: Job = {
      id: `j-${Date.now()}`,
      title,
      shortDescription: shortDesc,
      description,
      requiredSkills: skills.split(',').map(s => s.trim()).filter(Boolean),
      preferredKeywords: keywords.split(',').map(s => s.trim()).filter(Boolean),
      skillWeightage: {},
      createdAt: new Date().toISOString(),
    };
    saveJob(job);
    toast({ title: 'Job created!' });
    setOpen(false);
    setTitle(''); setShortDesc(''); setDescription(''); setSkills(''); setKeywords('');
    onCreated();
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>+ Create Job</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create Job Posting</DialogTitle>
        </DialogHeader>
        <div className="space-y-3">
          <div>
            <Label>Job Title *</Label>
            <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Frontend Developer" />
          </div>
          <div>
            <Label>Short Description</Label>
            <Input value={shortDesc} onChange={e => setShortDesc(e.target.value)} placeholder="Brief one-liner" />
          </div>
          <div>
            <Label>Full Description *</Label>
            <Textarea value={description} onChange={e => setDescription(e.target.value)} rows={4} />
          </div>
          <div>
            <Label>Required Skills * (comma-separated)</Label>
            <Input value={skills} onChange={e => setSkills(e.target.value)} placeholder="React, TypeScript, Node.js" />
          </div>
          <div>
            <Label>Preferred Keywords (comma-separated)</Label>
            <Input value={keywords} onChange={e => setKeywords(e.target.value)} placeholder="AWS, Docker, CI/CD" />
          </div>
          <Button onClick={handleCreate} className="w-full">Create Job</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
