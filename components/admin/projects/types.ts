export type Project = {
  id: string;
  title: string;
  description: string | null;
  tech_stack: string[] | null;
  repo_url: string | null;
  is_featured: boolean | null;
  created_at: string | null;
  role: string | null;
  key_features: string[] | null;
  screenshots: string[] | null;
  sort_order: number;
  updated_at: string;
};

export type ModalMode = "create" | "edit" | "delete";
