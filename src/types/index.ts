export interface Project {
  id: string;
  title: string;
  category: 'UI/UX' | 'Dev' | 'Motion Graphics';
  media_url: string | null;
  external_link: string | null;
  created_at: string;
}