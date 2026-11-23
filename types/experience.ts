export interface Experience {
  id: string;
  company_name: string;
  role: string;
  employment_type: string | null;
  start_date: string;
  end_date: string | null;
  is_current: boolean | null;
  description: string | null;
  created_at: string | null;
}