import { createClient } from '@supabase/supabase-js';

// وضعنا قيماً احتياطية هنا لمنع الشاشة البيضاء في حال غياب ملف .env
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// هذه هي الدالة التي كانت مفقودة وتسببت في المشكلة!
export async function getProjects() {
  // إذا كنا نستخدم المفاتيح الاحتياطية، أرجع مصفوفة فارغة مؤقتاً
  if (supabaseUrl === 'https://placeholder.supabase.co') return [];
  
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
  
  return data || [];
}