import { supabase } from '../../lib/supabase';
import type { TrxAppsItem, TrxAppsItemInsert } from '../../types/database';
const TABLE = 'trx_apps_items';
export const itemsService = {
 async list(): Promise<TrxAppsItem[]> { const {data,error}=await supabase.from(TABLE).select('*').order('created_at',{ascending:false}); if(error) throw error; return data as TrxAppsItem[]; },
 async create(input: TrxAppsItemInsert): Promise<TrxAppsItem> { const {data,error}=await supabase.from(TABLE).insert(input).select('*').single(); if(error) throw error; return data as TrxAppsItem; },
 async update(id:string,patch:Partial<TrxAppsItemInsert & Pick<TrxAppsItem,'is_completed'>>):Promise<TrxAppsItem>{const {data,error}=await supabase.from(TABLE).update(patch).eq('id',id).select('*').single();if(error)throw error;return data as TrxAppsItem;},
 async remove(id:string):Promise<void>{const {error}=await supabase.from(TABLE).delete().eq('id',id);if(error)throw error;}
};