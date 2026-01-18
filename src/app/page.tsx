'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { DataService, MOCK_COMPANY } from '@/lib/supabase';
import { ComplianceEngine } from '@/lib/compliance/engine';
import { Filing } from '@/types';
import { format } from 'date-fns';
import { DocumentVault } from '@/components/dashboard/document-vault';

export default function Dashboard() {
  const [filings, setFilings] = useState<Filing[]>([]);
  const [healthScore, setHealthScore] = useState(100);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      // In a real app, we'd get the current user's company ID
      const companyId = MOCK_COMPANY.id;
      const data = await DataService.getFilings(companyId);
      setFilings(data);

      const score = ComplianceEngine.calculateHealthScore(data);
      setHealthScore(score);
      setLoading(false);
    }
    loadData();
  }, []);

  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-500';
    if (score >= 50) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <main className="min-h-screen bg-background text-foreground p-8">
      <div className="max-w-6xl mx-auto space-y-8">

        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Ghost Founder</h1>
            <p className="text-muted-foreground">Compliance Automation for {MOCK_COMPANY.name}</p>
          </div>
          <div className="flex items-center space-x-4">
             <div className="text-right">
                <p className="text-sm text-muted-foreground">Current Status</p>
                <div className="flex items-center gap-2">
                   <div className={`h-3 w-3 rounded-full ${healthScore >= 80 ? 'bg-green-500' : 'bg-red-500'}`}></div>
                   <span className="font-medium">Active</span>
                </div>
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {/* Compliance Radar / Health Score */}
          <Card className="md:col-span-1 border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Compliance Radar</CardTitle>
              <CardDescription>Overall Health Score</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center pt-6">
               <div className="relative flex items-center justify-center h-40 w-40 rounded-full border-4 border-muted">
                  <div className={`text-4xl font-bold ${getScoreColor(healthScore)}`}>
                    {healthScore}%
                  </div>
                  <div className="absolute inset-0 rounded-full border-4 border-t-green-500 border-r-transparent border-b-transparent border-l-transparent rotate-45 opacity-20"></div>
               </div>
               <p className="mt-4 text-center text-sm text-muted-foreground">
                 {healthScore === 100 ? 'All systems nominal.' : 'Attention required on overdue items.'}
               </p>
            </CardContent>
          </Card>

          {/* Deadline Engine */}
          <Card className="md:col-span-2 border-border/50 bg-card/50 backdrop-blur">
            <CardHeader>
              <CardTitle>Deadline Engine</CardTitle>
              <CardDescription>Upcoming & Pending Filings</CardDescription>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="text-center py-4">Scanning regulatory network...</div>
              ) : (
                <div className="space-y-4">
                  {filings.map((filing) => (
                    <div key={filing.id} className="flex items-center justify-between p-4 rounded-lg border border-border bg-card/30">
                      <div className="flex flex-col">
                        <span className="font-medium">{filing.filing_type}</span>
                        <span className="text-xs text-muted-foreground">Due: {format(new Date(filing.due_date), 'PPP')}</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge variant={
                          filing.status === 'Completed' ? 'default' :
                          filing.status === 'Overdue' ? 'destructive' : 'secondary'
                        }>
                          {filing.status}
                        </Badge>
                        {filing.status !== 'Completed' && (
                          <Button size="sm" variant="outline">File Now</Button>
                        )}
                      </div>
                    </div>
                  ))}
                  {filings.length === 0 && (
                     <div className="text-center text-muted-foreground py-4">No pending filings found.</div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Document Vault */}
        <div className="grid grid-cols-1">
           <DocumentVault />
        </div>

      </div>
    </main>
  );
}
