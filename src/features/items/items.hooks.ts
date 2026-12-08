import { useMutation,useQuery,useQueryClient } from '@tanstack/react-query';
import { itemsService } from './items.service';
import type { TrxAppsItemInsert } from '../../types/database';
export const itemsKeys={all:['trx_apps','items'] as const};
export function useItems(){return useQuery({queryKey:itemsKeys.all,queryFn:itemsService.list});}
export function useCreateItem(){const client=useQueryClient();return useMutation({mutationFn:(input:TrxAppsItemInsert)=>itemsService.create(input),onSuccess:()=>client.invalidateQueries({queryKey:itemsKeys.all})});}
export function useUpdateItem(){const client=useQueryClient();return useMutation({mutationFn:({id,patch}:{id:string;patch:Parameters<typeof itemsService.update>[1]})=>itemsService.update(id,patch),onSuccess:()=>client.invalidateQueries({queryKey:itemsKeys.all})});}
export function useDeleteItem(){const client=useQueryClient();return useMutation({mutationFn:(id:string)=>itemsService.remove(id),onSuccess:()=>client.invalidateQueries({queryKey:itemsKeys.all})});}