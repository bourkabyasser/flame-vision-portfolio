export type ProjectCategory = 'UI/UX' | 'Dev' | 'Motion Graphics';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  media_url: string | null;
  external_link: string | null;
  created_at: string;
}

export type NewProject = Omit<Project, 'id' | 'created_at'>;