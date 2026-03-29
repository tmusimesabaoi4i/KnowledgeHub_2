import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { knowledgeService } from '@/services/knowledgeService';
import type {
  KnowledgeFilter,
  KnowledgeItemCreateInput,
  KnowledgeItemUpdateInput,
} from '@/models/knowledge';

const KNOWLEDGE_KEY = ['knowledgeItems'];

export function useKnowledgeItems(filter?: KnowledgeFilter, isAdmin = false) {
  return useQuery({
    queryKey: [...KNOWLEDGE_KEY, { filter, isAdmin }],
    queryFn: () =>
      isAdmin
        ? knowledgeService.getAll(filter)
        : knowledgeService.getPublished(filter),
  });
}

export function useKnowledgeItem(id: string | null) {
  return useQuery({
    queryKey: [...KNOWLEDGE_KEY, id],
    queryFn: () => (id ? knowledgeService.getById(id) : null),
    enabled: !!id,
  });
}

export function useCreateKnowledgeItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: KnowledgeItemCreateInput) => knowledgeService.create(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KNOWLEDGE_KEY });
    },
  });
}

export function useUpdateKnowledgeItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: KnowledgeItemUpdateInput) => knowledgeService.update(input),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KNOWLEDGE_KEY });
    },
  });
}

export function useHideKnowledgeItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      reason,
      updatedByEmail,
    }: {
      id: string;
      reason: string;
      updatedByEmail: string;
    }) => knowledgeService.hide(id, reason, updatedByEmail),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KNOWLEDGE_KEY });
    },
  });
}

export function usePublishKnowledgeItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, updatedByEmail }: { id: string; updatedByEmail: string }) =>
      knowledgeService.publish(id, updatedByEmail),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: KNOWLEDGE_KEY });
    },
  });
}
