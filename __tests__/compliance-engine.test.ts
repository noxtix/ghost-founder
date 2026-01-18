import { ComplianceEngine } from '../src/lib/compliance/engine';
import { DocumentParser } from '../src/lib/compliance/document-parser';
import { Company, Filing } from '../src/types';

// Mocks
const MOCK_COMPANY: Company = {
  id: 'test-id',
  user_id: 'user-id',
  name: 'Test Corp',
  gst_status: 'Active',
  incorporation_date: '2023-01-01',
  created_at: '2023-01-01',
};

const MOCK_FILINGS: Filing[] = [
  { id: '1', company_id: 'test-id', filing_type: 'Type A', due_date: '2023-01-01', status: 'Completed', created_at: '2023-01-01' },
  { id: '2', company_id: 'test-id', filing_type: 'Type B', due_date: '2023-01-01', status: 'Pending', created_at: '2023-01-01' },
  { id: '3', company_id: 'test-id', filing_type: 'Type C', due_date: '2023-01-01', status: 'Overdue', created_at: '2023-01-01' },
];

describe('Compliance Engine', () => {
  test('calculateDeadlines returns correct number of deadlines for Active GST company', () => {
    const deadlines = ComplianceEngine.calculateDeadlines(MOCK_COMPANY);
    // GST (2) + ROC (1) = 3 (TDS requires PAN, let's add PAN to mock or check logic)
    // The Rules in src/lib/compliance/rules.ts:
    // GST-GSTR1 (Active), GST-GSTR3B (Active), TDS (has PAN?), ROC (Always)

    // Our Mock company has no PAN initially. Let's check rules.ts
    // TDS rule: isApplicable: (company) => !!company.pan_number

    // So expect 2 GST + 1 ROC = 3
    expect(deadlines.length).toBe(3);
  });

  test('calculateHealthScore calculates correctly', () => {
    // 1 Overdue. Penalty = 20. Score = 80.
    const score = ComplianceEngine.calculateHealthScore(MOCK_FILINGS);
    expect(score).toBe(80);
  });

  test('calculateHealthScore handles all overdue', () => {
    const filings: Filing[] = [
      { id: '1', company_id: 'test', filing_type: 'A', due_date: '', status: 'Overdue', created_at: '' },
      { id: '2', company_id: 'test', filing_type: 'B', due_date: '', status: 'Overdue', created_at: '' },
      { id: '3', company_id: 'test', filing_type: 'C', due_date: '', status: 'Overdue', created_at: '' },
      { id: '4', company_id: 'test', filing_type: 'D', due_date: '', status: 'Overdue', created_at: '' },
      { id: '5', company_id: 'test', filing_type: 'E', due_date: '', status: 'Overdue', created_at: '' },
      { id: '6', company_id: 'test', filing_type: 'F', due_date: '', status: 'Overdue', created_at: '' },
    ];
    // 6 * 20 = 120 deduction. Score should be 0 (max(0, 100-120)).
    expect(ComplianceEngine.calculateHealthScore(filings)).toBe(0);
  });
});

describe('Document Parser', () => {
  test('Categorizes COI correctly', () => {
    expect(DocumentParser.categorizeDocument('My_Company_COI.pdf')).toBe('Incorporation Documents');
  });

  test('Categorizes GSTR1 correctly', () => {
    expect(DocumentParser.categorizeDocument('GSTR1_Oct.pdf')).toBe('GST Filings');
  });

  test('Categorizes Unknown correctly', () => {
    expect(DocumentParser.categorizeDocument('Random_File.txt')).toBe('Uncategorized');
  });
});
