export type GSTStatus = 'Active' | 'Inactive' | 'Not Applicable';
export type FilingStatus = 'Pending' | 'Completed' | 'Overdue';

export interface Company {
  id: string;
  user_id: string;
  name: string;
  pan_number?: string;
  gst_status: GSTStatus;
  incorporation_date: string; // ISO Date string
  created_at: string;
}

export interface Filing {
  id: string;
  company_id: string;
  filing_type: string;
  due_date: string; // ISO Date string
  status: FilingStatus;
  completed_date?: string;
  created_at: string;
}

// Helper types for the Engine
export interface ComplianceRule {
  id: string;
  name: string;
  description: string;
  frequency: 'Monthly' | 'Quarterly' | 'Annual';
  category: 'GST' | 'TDS' | 'ROC';
  isApplicable: (company: Company) => boolean;
  calculateDueDate: (company: Company) => Date;
}
