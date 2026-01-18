import { NextResponse } from 'next/server';
import { ComplianceEngine } from '@/lib/compliance/engine';
import { MOCK_COMPANY } from '@/lib/supabase';
import { differenceInDays } from 'date-fns';

export async function GET() {
  // Mock checking for the mock company
  const company = MOCK_COMPANY;
  const deadlines = ComplianceEngine.calculateDeadlines(company);
  const now = new Date();

  const notifications = [];

  for (const deadline of deadlines) {
    const daysUntilDue = differenceInDays(deadline.dueDate, now);

    // Check if within 7 days
    if (daysUntilDue >= 0 && daysUntilDue <= 7) {
      notifications.push({
        type: 'deadline_warning',
        message: `Upcoming Deadline: ${deadline.name} is due in ${daysUntilDue} days.`,
        dueDate: deadline.dueDate,
        ruleId: deadline.ruleId
      });
    }
  }

  return NextResponse.json({
    company: company.name,
    notifications: notifications,
    checked_at: now.toISOString()
  });
}
