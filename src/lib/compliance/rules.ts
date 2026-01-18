import { ComplianceRule } from '@/types';
import { addMonths, addYears, endOfMonth, setDate } from 'date-fns';

export const INDIAN_STARTUP_RULES: ComplianceRule[] = [
  {
    id: 'gst-gstr1',
    name: 'GSTR-1 (Monthly)',
    description: 'Details of outward supplies of goods or services',
    frequency: 'Monthly',
    category: 'GST',
    isApplicable: (company) => company.gst_status === 'Active',
    calculateDueDate: (_company) => {
      // 11th of the next month
      const now = new Date();
      const nextMonth = addMonths(now, 1);
      return setDate(nextMonth, 11);
    },
  },
  {
    id: 'gst-gstr3b',
    name: 'GSTR-3B (Monthly)',
    description: 'Summary return of outward supplies and input tax credit',
    frequency: 'Monthly',
    category: 'GST',
    isApplicable: (company) => company.gst_status === 'Active',
    calculateDueDate: (_company) => {
      // 20th of the next month
      const now = new Date();
      const nextMonth = addMonths(now, 1);
      return setDate(nextMonth, 20);
    },
  },
  {
    id: 'tds-quarterly',
    name: 'TDS Quarterly Return',
    description: 'Quarterly statement of TDS deposited',
    frequency: 'Quarterly',
    category: 'TDS',
    isApplicable: (company) => !!company.pan_number, // Assumed applicable for all registered companies
    calculateDueDate: (_company) => {
        // Simplified: 31st of month after quarter end.
        // For demo, just showing end of next month
        const now = new Date();
        const nextMonth = addMonths(now, 1);
        return endOfMonth(nextMonth);
    },
  },
  {
    id: 'roc-aoc4',
    name: 'AOC-4 (Annual)',
    description: 'Filing of financial statements with ROC',
    frequency: 'Annual',
    category: 'ROC',
    isApplicable: (_company) => true,
    calculateDueDate: (_company) => {
      // 30 days from AGM (AGM usually by Sept 30). So Oct 30.
      const now = new Date();
      const currentYear = now.getFullYear();
      return new Date(currentYear, 9, 30); // Month is 0-indexed. 9 is Oct.
    },
  },
];
