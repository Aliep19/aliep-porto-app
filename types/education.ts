export interface Education {
  id: string;
  institution: string;
  degree: string;
  start_date: string;
  end_date: string | null;
  gpa: string | null;
  description: string | null;
}