import { queryOptions } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

export interface LibraryItem { id: string; kind: 'game' | 'app' | 'imported'; source_id: string | null; title: string; url: string; icon_url: string | null; folder: string | null }

export const libraryQuery = (userId: string | undefined) => queryOptions({
  queryKey: ['library', userId],
  enabled: Boolean(userId),
  queryFn: async (): Promise<LibraryItem[]> => {
    const { data, error } = await supabase.from('library_items').select('id,kind,source_id,title,url,icon_url,folder').order('created_at');
    if (error) throw error;
    return (data ?? []) as LibraryItem[];
  },
});

export async function addToLibrary(item: { kind: LibraryItem['kind']; source_id?: string; title: string; url: string; icon_url?: string | null; folder?: string | null }) {
  const { error } = await supabase.from('library_items').upsert({ ...item, source_id: item.source_id ?? crypto.randomUUID() }, { onConflict: 'user_id,source_id' });
  if (error) throw error;
}
export async function removeFromLibrary(id: string) {
  const { error } = await supabase.from('library_items').delete().eq('id', id);
  if (error) throw error;
}
export async function removeBySource(sourceId: string) {
  const { error } = await supabase.from('library_items').delete().eq('source_id', sourceId);
  if (error) throw error;
}

/** Web apps offered in the Moony Store. */
export const storeApps = [
  { id: 'app-excalidraw', title: 'Excalidraw', category: 'Creativity', url: 'https://excalidraw.com/', description: 'Sketch hand-drawn style diagrams.' },
  { id: 'app-photopea', title: 'Photopea', category: 'Creativity', url: 'https://www.photopea.com/', description: 'Photo editor that runs in the browser.' },
  { id: 'app-tldraw', title: 'tldraw', category: 'Creativity', url: 'https://www.tldraw.com/', description: 'Infinite whiteboard for quick ideas.' },
  { id: 'app-wikipedia', title: 'Wikipedia', category: 'Reference', url: 'https://en.m.wikipedia.org/', description: 'The free encyclopedia.' },
  { id: 'app-openstreetmap', title: 'Map', category: 'Utilities', url: 'https://www.openstreetmap.org/export/embed.html', description: 'Open world map.' },
  { id: 'app-calculator', title: 'Calculator', category: 'Utilities', url: 'https://www.desmos.com/scientific', description: 'Scientific calculator by Desmos.' },
] as const;

export function isValidAppUrl(url: string) {
  try { const u = new URL(url); return u.protocol === 'https:'; } catch { return false; }
}
