export interface TrxAppsItem {
  id: string;
  name: string;
  description: string | null;
  is_completed: boolean;
  created_at: string;
  updated_at: string;
}

export type TrxAppsItemInsert = Pick<TrxAppsItem, 'name'> &
  Partial<Pick<TrxAppsItem, 'description' | 'is_completed'>>;
