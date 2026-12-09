import { useCallback, useEffect, useSyncExternalStore } from 'react';
import { supabase } from '../lib/supabase';

export interface Favorite {
  id: string;
  object_type: string;
  record_id: string;
  folder_id: string | null;
  position: number;
  created_at?: string;
  label?: string;
}

export interface FavoriteFolder {
  id: string;
  name: string;
  position: number;
}

export interface FavoriteGroup {
  folder: FavoriteFolder | null;
  items: Favorite[];
}

const byPosition = <T extends { position: number }>(a: T, b: T) => a.position - b.position;

/** Folders (sorted) first, each with its sorted items; ungrouped favorites come last with folder = null. */
export function orderFavorites(favorites: Favorite[], folders: FavoriteFolder[]): FavoriteGroup[] {
  const sortedFolders = [...folders].sort(byPosition);
  const known = new Set(sortedFolders.map((f) => f.id));
  const groups: FavoriteGroup[] = sortedFolders.map((folder) => ({
    folder,
    items: favorites.filter((f) => f.folder_id === folder.id).sort(byPosition),
  }));
  const loose = favorites.filter((f) => !f.folder_id || !known.has(f.folder_id)).sort(byPosition);
  groups.push({ folder: null, items: loose });
  return groups;
}

/** Fractional position that lands at `index` among `items` (already sorted, excluding the moved item). */
export function positionAt(items: Array<{ position: number }>, index: number): number {
  if (items.length === 0) return 1;
  if (index <= 0) return items[0].position - 1;
  if (index >= items.length) return items[items.length - 1].position + 1;
  return (items[index - 1].position + items[index].position) / 2;
}

// One shared store so every FavoriteButton / sidebar / command-menu consumer reuses a single fetch.
interface FavState {
  favorites: Favorite[];
  folders: FavoriteFolder[];
  loading: boolean;
}
let state: FavState = { favorites: [], folders: [], loading: true };
let started = false;
let inFlight: Promise<void> | null = null;
const listeners = new Set<() => void>();
const setState = (patch: Partial<FavState> | ((s: FavState) => Partial<FavState>)) => {
  state = { ...state, ...(typeof patch === 'function' ? patch(state) : patch) };
  listeners.forEach((l) => l());
};
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
const getState = () => state;

async function loadShared(): Promise<void> {
  if (inFlight) return inFlight;
  inFlight = (async () => {
    try {
      const [f, d] = await Promise.all([
        supabase.from('smartcrm_favorites').select('*').order('position'),
        supabase.from('smartcrm_favorite_folders').select('*').order('position'),
      ]);
      setState({
        favorites: ((f.data as Favorite[]) || []).map((x) => ({ ...x, position: Number(x.position) })),
        folders: ((d.data as FavoriteFolder[]) || []).map((x) => ({ ...x, position: Number(x.position) })),
      });
    } catch {
      /* keep previous state; favorites tables may be missing */
    } finally {
      setState({ loading: false });
      inFlight = null;
    }
  })();
  return inFlight;
}

/** Test helper: forget cached favorites. */
export function resetFavoritesStore() {
  state = { favorites: [], folders: [], loading: true };
  started = false;
  inFlight = null;
}

export function useFavorites() {
  const { favorites, folders, loading } = useSyncExternalStore(subscribe, getState, getState);
  const load = loadShared;

  useEffect(() => {
    if (started) return;
    started = true;
    void loadShared();
  }, []);

  const isFavorite = useCallback(
    (objectType: string, recordId: string) =>
      favorites.some((f) => f.object_type === objectType && f.record_id === String(recordId)),
    [favorites]
  );

  const addFavorite = useCallback(
    async (objectType: string, recordId: string, folderId: string | null = null) => {
      const position = positionAt(
        favorites.filter((f) => f.folder_id === folderId).sort(byPosition),
        Number.MAX_SAFE_INTEGER
      );
      const { data } = await supabase
        .from('smartcrm_favorites')
        .upsert(
          { object_type: objectType, record_id: String(recordId), folder_id: folderId, position },
          { onConflict: 'user_id,object_type,record_id', ignoreDuplicates: true }
        )
        .select()
        .maybeSingle();
      await load();
      return data as Favorite | null;
    },
    [favorites, load]
  );

  const removeFavorite = useCallback(
    async (objectType: string, recordId: string) => {
      setState((st) => ({
        favorites: st.favorites.filter((f) => !(f.object_type === objectType && f.record_id === String(recordId))),
      }));
      await supabase
        .from('smartcrm_favorites')
        .delete()
        .eq('object_type', objectType)
        .eq('record_id', String(recordId));
    },
    []
  );

  const toggleFavorite = useCallback(
    async (objectType: string, recordId: string) => {
      if (isFavorite(objectType, recordId)) await removeFavorite(objectType, recordId);
      else await addFavorite(objectType, recordId);
    },
    [isFavorite, addFavorite, removeFavorite]
  );

  /** Move a favorite to `index` within `folderId` (null = ungrouped). Optimistic. */
  const moveFavorite = useCallback(
    async (favoriteId: string, folderId: string | null, index: number) => {
      const target = favorites
        .filter((f) => f.id !== favoriteId && (f.folder_id ?? null) === folderId)
        .sort(byPosition);
      const position = positionAt(target, index);
      setState((st) => ({
        favorites: st.favorites.map((f) => (f.id === favoriteId ? { ...f, folder_id: folderId, position } : f)),
      }));
      await supabase.from('smartcrm_favorites').update({ folder_id: folderId, position }).eq('id', favoriteId);
    },
    [favorites]
  );

  const createFolder = useCallback(
    async (name: string) => {
      const position = positionAt([...folders].sort(byPosition), Number.MAX_SAFE_INTEGER);
      await supabase.from('smartcrm_favorite_folders').insert({ name, position });
      await load();
    },
    [folders, load]
  );

  const renameFolder = useCallback(
    async (id: string, name: string) => {
      setState((st) => ({ folders: st.folders.map((f) => (f.id === id ? { ...f, name } : f)) }));
      await supabase.from('smartcrm_favorite_folders').update({ name }).eq('id', id);
    },
    []
  );

  const deleteFolder = useCallback(
    async (id: string) => {
      await supabase.from('smartcrm_favorite_folders').delete().eq('id', id);
      await load();
    },
    [load]
  );

  return {
    favorites,
    folders,
    groups: orderFavorites(favorites, folders),
    loading,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    moveFavorite,
    createFolder,
    renameFolder,
    deleteFolder,
    reload: load,
  };
}
