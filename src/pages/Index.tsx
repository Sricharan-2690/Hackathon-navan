import { useState } from 'react';
import { Job } from '@/lib/types';
import { getJobs } from '@/lib/store';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import ApplyDialog from '@/components/ApplyDialog';

const Index = () => {
  const [jobs] = useState<Job[]>(getJobs());
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [applyJob, setApplyJob] = useState<Job | null>(null);

  if (selectedJob) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card px-6 py-4">
          <div className="mx-auto max-w-4xl flex items-center gap-4">
            <Button variant="ghost" onClick={() => setSelectedJob(null)}>← Back</Button>
            <h1 className="text-xl font-bold">Job Details</h1>
          </div>
        </header>
        <main className="mx-auto max-w-4xl p-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">{selectedJob.title}</CardTitle>
              <p className="text-muted-foreground">{selectedJob.shortDescription}</p>
            </CardHeader>
            <CardContent>
              <h3 className="font-semibold mb-2">Description</h3>
              <p className="text-foreground whitespace-pre-wrap mb-4">{selectedJob.description}</p>
            </CardContent>
            <CardFooter>
              <Button onClick={() => setApplyJob(selectedJob)}>Apply Now</Button>
            </CardFooter>
          </Card>
        </main>
        {applyJob && <ApplyDialog job={applyJob} onClose={() => setApplyJob(null)} />}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card px-6 py-4">
        <div className="mx-auto max-w-5xl flex items-center justify-between">
          <h1 className="text-xl font-bold">HireDesk</h1>
          <Button variant="outline" asChild>
            <a href="/admin">Admin Panel</a>
          </Button>
        </div>
      </header>
      <main className="mx-auto max-w-5xl p-6">
        <h2 className="text-2xl font-bold mb-6">Open Positions</h2>
        {jobs.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center text-muted-foreground">
              No job openings yet. Check back soon!
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {jobs.map(job => (
              <Card key={job.id} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="text-lg">{job.title}</CardTitle>
                  <p className="text-sm text-muted-foreground">{job.shortDescription}</p>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="flex flex-wrap gap-1">
                    {job.requiredSkills.slice(0, 3).map(s => (
                      <Badge key={s} variant="secondary">{s}</Badge>
                    ))}
                    {job.requiredSkills.length > 3 && (
                      <Badge variant="outline">+{job.requiredSkills.length - 3}</Badge>
                    )}
                  </div>
                </CardContent>
                <CardFooter className="gap-2">
                  <Button variant="outline" size="sm" onClick={() => setSelectedJob(job)}>View</Button>
                  <Button size="sm" onClick={() => setApplyJob(job)}>Apply</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
      </main>
      {applyJob && <ApplyDialog job={applyJob} onClose={() => setApplyJob(null)} />}
    </div>
  );
};

export default Index;
