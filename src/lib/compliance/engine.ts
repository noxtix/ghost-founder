import { Company, Filing, FilingStatus } from '@/types';
import { INDIAN_STARTUP_RULES } from './rules';
import { DataService } from '../supabase';

export class ComplianceEngine {

  static checkApplicability(company: Company, ruleId: string): boolean {
    const rule = INDIAN_STARTUP_RULES.find(r => r.id === ruleId);
    if (!rule) return false;
    return rule.isApplicable(company);
  }

  static calculateDeadlines(company: Company): { ruleId: string; dueDate: Date; name: string }[] {
    const deadlines: { ruleId: string; dueDate: Date; name: string }[] = [];

    for (const rule of INDIAN_STARTUP_RULES) {
      if (rule.isApplicable(company)) {
        deadlines.push({
          ruleId: rule.id,
          name: rule.name,
          dueDate: rule.calculateDueDate(company)
        });
      }
    }
    return deadlines;
  }

  static calculateHealthScore(filings: Filing[]): number {
    if (filings.length === 0) return 100; // No filings, no problems?

    const totalFilings = filings.length;
    let score = 100;

    // Weights
    const PENALTY_OVERDUE = 20;
    const PENALTY_PENDING_NEAR_DUE = 5; // Ignored for simplicity in this MVP version, focusing on status

    const overdueCount = filings.filter(f => f.status === 'Overdue').length;
    const pendingCount = filings.filter(f => f.status === 'Pending').length;
    // We could penalize pending if past due, but 'Overdue' status handles that.

    // Simple Formula: Start at 100. Subtract 20 for every overdue.
    // Maybe too harsh.
    // Alternative: (Completed / Total) * 100?
    // Let's use weighted deduction.

    const deduction = (overdueCount * PENALTY_OVERDUE);
    score = Math.max(0, 100 - deduction);

    return score;
  }

  static async runComplianceCheck(companyId: string) {
      // In a real background job, this would fetch company, check rules, create missing filings in DB
      // For MVP, we just return the calculation
      const filings = await DataService.getFilings(companyId);
      return this.calculateHealthScore(filings);
  }
}
