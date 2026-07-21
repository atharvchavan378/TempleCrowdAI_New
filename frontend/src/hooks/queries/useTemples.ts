/**
 * React Query hooks for temple CRUD, listing, and search.
 */

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { templeService } from "@/services/templeService";
import type { TempleFormValues, TempleSearchParams } from "@/types/temple";

export function useTemples(page: number, pageSize: number, status?: string) {
  return useQuery({
    queryKey: ["temples", "list", page, pageSize, status],
    queryFn: () => templeService.listTemples(page, pageSize, status),
  });
}

export function useTempleSearch(params: TempleSearchParams) {
  return useQuery({
    queryKey: ["temples", "search", params],
    queryFn: () => templeService.searchTemples(params),
    placeholderData: (previous) => previous,
  });
}

export function useTemple(id: number | string | undefined) {
  return useQuery({
    queryKey: ["temples", "detail", id],
    queryFn: () => templeService.getTemple(id as number | string),
    enabled: id !== undefined && id !== null && id !== "",
  });
}

export function useCreateTemple() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: TempleFormValues) => templeService.createTemple(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["temples"] });
    },
  });
}

export function useUpdateTemple(id: number | string) {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload: Partial<TempleFormValues>) => templeService.updateTemple(id, payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["temples"] });
    },
  });
}

export function useDeleteTemple() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number | string) => templeService.deleteTemple(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["temples"] });
    },
  });
}
