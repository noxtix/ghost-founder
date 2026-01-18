import { createClient } from '@supabase/supabase-js';
import { Company, Filing, FilingStatus } from '@/types';

// Mock Data
export const MOCK_COMPANY: Company = {
  id: 'mock-company-id',
  user_id: 'mock-user-id',
  name: 'Ghost Founder Technologies Pvt Ltd',
  pan_number: 'ABCDE1234F',
  gst_status: 'Active',
  incorporation_date: '2023-01-01',
  created_at: new Date().toISOString(),
};

export const MOCK_FILINGS: Filing[] = [
  {
    id: 'f1',
    company_id: 'mock-company-id',
    filing_type: 'GST_GSTR1',
    due_date: '2023-11-11', // Past
    status: 'Completed',
    completed_date: '2023-11-10',
    created_at: new Date().toISOString(),
  },
  {
    id: 'f2',
    company_id: 'mock-company-id',
    filing_type: 'GST_GSTR3B',
    due_date: '2023-11-20', // Past
    status: 'Overdue',
    created_at: new Date().toISOString(),
  },
  {
    id: 'f3',
    company_id: 'mock-company-id',
    filing_type: 'TDS_Q3',
    due_date: '2024-01-31', // Future (relative to assumption)
    status: 'Pending',
    created_at: new Date().toISOString(),
  },
];

// Supabase Client initialization
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const supabase = (supabaseUrl && supabaseAnonKey)
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Service Layer
export const DataService = {
  getCompany: async (userId: string): Promise<Company | null> => {
    if (supabase) {
      const { data, error } = await supabase
        .from('companies')
        .select('*')
        .eq('user_id', userId)
        .single();
      if (error) throw error;
      return data;
    }
    // Mock Fallback
    return MOCK_COMPANY;
  },

  getFilings: async (companyId: string): Promise<Filing[]> => {
    if (supabase) {
      const { data, error } = await supabase
        .from('filings')
        .select('*')
        .eq('company_id', companyId);
      if (error) throw error;
      return data;
    }
    // Mock Fallback
    return MOCK_FILINGS;
  },

  updateFilingStatus: async (filingId: string, status: FilingStatus) => {
    if (supabase) {
      const { error } = await supabase.from('filings').update({ status }).eq('id', filingId);
      if (error) throw error;
      return;
    }
    // Mock
    console.log(`[Mock] Updated filing ${filingId} to ${status}`);
  }
};
