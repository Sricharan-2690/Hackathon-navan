import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Job, Candidate } from '@/lib/types';
import { getJobs, getCandidates, updateCandidate, mockGenerateQuestions } from '@/lib/store';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import CreateJobDialog from '@/components/CreateJobDialog';
import VoiceAssessment from '@/components/VoiceAssessment';
import { toast } from '@/hooks/use-toast';

export default function Admin() {
  const navigate = useNavigate();
  const [jobs, setJobs] = useState<Job[]>(getJobs());
  const [selectedJobId, setSelectedJobId] = useState<string>('all');
  const [, setTick] = useState(0);
  const [assessCandidate, setAssessCandidate] = useState<Candidate | null>(null);
  const [expandedCandidate, setExpandedCandidate] = useState<string | null>(null);

  const refresh = useCallback(() => {
    setJobs(getJobs());
    setTick(t => t + 1);
  }, []);

  const allCandidates = getCandidates();
  const candidates = selectedJobId === 'all' ? allCandidates : allCandidates.filter(c => c.jobId === selectedJobId);

  // Round 1: only pending candidates (not yet qualified or rejected)
  const round1 = candidates.filter(c => c.round1Status === 'pending');
  // Round 2: qualified but not yet completed/hired/rejected in final
  const round2 = candidates.filter(c => c.round1Status === 'qualified' && c.finalStatus === 'pending' && c.round2Status !== 'completed');
  // Final: completed assessment but not hired
  const final = candidates.filter(c => (c.round2Status === 'completed' || c.finalStatus === 'rejected') && c.finalStatus !== 'hired');
  // Hired section
  const hired = candidates.filter(c => c.finalStatus === 'hired');

  const moveToRound2 = (c: Candidate) => {
    const questions = mockGenerateQuestions(getJobs().find(j => j.id === c.jobId)!);
    updateCandidate(c.id, { round1Status: 'qualified', assessmentQuestions: questions, round2Status: 'not_started' });
    toast({ title: `${c.name} moved to Round 2` });
    refresh();
  };

  const rejectRound1 = (c: Candidate) => {
    updateCandidate(c.id, { round1Status: 'rejected' });
    toast({ title: `${c.name} rejected` });
    refresh();
  };

  const startAssessment = (c: Candidate) => {
    updateCandidate(c.id, { round2Status: 'in_progress' });
    refresh();
    setAssessCandidate({ ...c, round2Status: 'in_progress' });
  };

  const markFinal = (c: Candidate, status: 'hired' | 'rejected') => {
    updateCandidate(c.id, { finalStatus: status });
    toast({ title: `${c.name} ${status === 'hired' ? 'Hired! 🎉' : 'Rejected'}` });
    refresh();
  };

  const getJobTitle = (jobId: string) => jobs.find(j => j.id === jobId)?.title || 'Unknown';

  const toggleExpand = (id: string) => {
    setExpandedCandidate(prev => prev === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card px-6 py-4">
        <div className="mx-auto max-w-6xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold">HireDesk Admin</h1>
            <Button variant="ghost" size="sm" onClick={() => navigate('/')}>← Home</Button>
          </div>
          <div className="flex items-center gap-3">
            <Select value={selectedJobId} onValueChange={setSelectedJobId}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by job" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Jobs</SelectItem>
                {jobs.map(j => (
                  <SelectItem key={j.id} value={j.id}>{j.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <CreateJobDialog onCreated={refresh} />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl p-6">
        <Tabs defaultValue="round1">
          <TabsList>
            <TabsTrigger value="round1">Round 1 - Resume ({round1.length})</TabsTrigger>
            <TabsTrigger value="round2">Round 2 - Assessment ({round2.length})</TabsTrigger>
            <TabsTrigger value="final">Final ({final.length})</TabsTrigger>
            <TabsTrigger value="hired">Hired ({hired.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="round1">
            <Card>
              <CardHeader><CardTitle>Resume Screening</CardTitle></CardHeader>
              <CardContent>
                {round1.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No candidates yet</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Job</TableHead>
                        <TableHead>Score</TableHead>
                        <TableHead>Matching</TableHead>
                        <TableHead>Missing</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {round1.sort((a, b) => (b.resumeScore || 0) - (a.resumeScore || 0)).map(c => (
                        <>
                          <TableRow key={c.id} className="cursor-pointer" onClick={() => toggleExpand(c.id)}>
                            <TableCell className="font-medium">{c.name}</TableCell>
                            <TableCell className="text-sm">{getJobTitle(c.jobId)}</TableCell>
                            <TableCell>
                              <Badge variant={c.resumeScore! >= 7 ? 'default' : c.resumeScore! >= 4 ? 'secondary' : 'destructive'}>
                                {c.resumeScore}/10
                              </Badge>
                            </TableCell>
                            <TableCell className="text-sm">{c.matchingSkills.join(', ') || '—'}</TableCell>
                            <TableCell className="text-sm">{c.missingSkills.join(', ') || '—'}</TableCell>
                            <TableCell>
                              <div className="flex gap-1" onClick={e => e.stopPropagation()}>
                                <Button size="sm" onClick={() => moveToRound2(c)}>Advance</Button>
                                <Button size="sm" variant="destructive" onClick={() => rejectRound1(c)}>Reject</Button>
                              </div>
                            </TableCell>
                          </TableRow>
                          {expandedCandidate === c.id && (
                            <TableRow key={`${c.id}-detail`}>
                              <TableCell colSpan={6} className="bg-muted/50">
                                <div className="py-2 px-1">
                                  <p className="text-sm font-medium mb-1">AI Reasoning:</p>
                                  <p className="text-sm text-muted-foreground">{c.aiReasoning}</p>
                                </div>
                              </TableCell>
                            </TableRow>
                          )}
                        </>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="round2">
            <Card>
              <CardHeader><CardTitle>Voice Assessment</CardTitle></CardHeader>
              <CardContent>
                {round2.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No candidates in Round 2</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Job</TableHead>
                        <TableHead>Resume Score</TableHead>
                        <TableHead>Assessment Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {round2.map(c => (
                        <TableRow key={c.id}>
                          <TableCell className="font-medium">{c.name}</TableCell>
                          <TableCell className="text-sm">{getJobTitle(c.jobId)}</TableCell>
                          <TableCell><Badge variant="secondary">{c.resumeScore}/10</Badge></TableCell>
                          <TableCell>
                            <Badge variant={c.round2Status === 'completed' ? 'default' : 'outline'}>
                              {c.round2Status}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            {(c.round2Status === 'not_started' || c.round2Status === 'in_progress') && (
                              <Button size="sm" onClick={() => startAssessment(c)}>
                                {c.round2Status === 'not_started' ? 'Start Assessment' : 'Continue'}
                              </Button>
                            )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="final">
            <Card>
              <CardHeader><CardTitle>Final Review</CardTitle></CardHeader>
              <CardContent>
                {final.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No candidates in final review</p>
                ) : (
                  <div className="space-y-3">
                    {final.map(c => (
                      <div key={c.id} className="border rounded-md p-3">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <p className="font-medium">{c.name}</p>
                            <p className="text-xs text-muted-foreground">{getJobTitle(c.jobId)}</p>
                          </div>
                          <Badge variant={c.finalStatus === 'rejected' ? 'destructive' : 'secondary'}>
                            {c.finalStatus === 'rejected' ? 'Rejected' : `Score: ${c.finalScore}`}
                          </Badge>
                        </div>
                        <p className="text-sm">Resume: {c.resumeScore}/10 | Final: {c.finalScore}/10</p>
                        <div className="flex gap-1 mt-2">
                          <Button size="sm" onClick={() => markFinal(c, 'hired')}>Hire</Button>
                          {c.finalStatus !== 'rejected' && (
                            <Button size="sm" variant="destructive" onClick={() => markFinal(c, 'rejected')}>Reject</Button>
                          )}
                          {c.finalStatus === 'rejected' && (
                            <Button size="sm" variant="outline" onClick={() => markFinal(c, 'hired')}>Override → Hire</Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="hired">
            <Card>
              <CardHeader><CardTitle>Hired Candidates 🎉</CardTitle></CardHeader>
              <CardContent>
                {hired.length === 0 ? (
                  <p className="text-muted-foreground text-center py-8">No hired candidates yet</p>
                ) : (
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Job</TableHead>
                        <TableHead>Resume Score</TableHead>
                        <TableHead>Final Score</TableHead>
                        <TableHead>Status</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {hired.map(c => (
                        <TableRow key={c.id}>
                          <TableCell className="font-medium">{c.name}</TableCell>
                          <TableCell className="text-sm">{getJobTitle(c.jobId)}</TableCell>
                          <TableCell><Badge variant="secondary">{c.resumeScore}/10</Badge></TableCell>
                          <TableCell><Badge variant="secondary">{c.finalScore}/10</Badge></TableCell>
                          <TableCell><Badge variant="default">✅ Hired</Badge></TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {assessCandidate && (
        <VoiceAssessment
          candidate={assessCandidate}
          onClose={() => { setAssessCandidate(null); refresh(); }}
          onUpdate={refresh}
        />
      )}
    </div>
  );
}
