import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { AvailableCode, RedemptionRecord } from "../backend.d";
import { useActor } from "./useActor";

export function useAvailableCodes() {
  const { actor, isFetching } = useActor();
  return useQuery<AvailableCode[]>({
    queryKey: ["availableCodes"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAvailableCodes();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyRedemptions() {
  const { actor, isFetching } = useActor();
  return useQuery<RedemptionRecord[]>({
    queryKey: ["myRedemptions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyRedemptions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAllRedemptions() {
  const { actor, isFetching } = useActor();
  return useQuery<RedemptionRecord[]>({
    queryKey: ["allRedemptions"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllRedemptions();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["isAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRedeemCode() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (code: string) => {
      if (!actor) throw new Error("Not connected");
      return actor.redeemCode(code);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["availableCodes"] });
      queryClient.invalidateQueries({ queryKey: ["myRedemptions"] });
      queryClient.invalidateQueries({ queryKey: ["allRedemptions"] });
    },
  });
}

export function useAddCode() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      code,
      rewardName,
      description,
      maxClaims,
    }: {
      code: string;
      rewardName: string;
      description: string;
      maxClaims: bigint;
    }) => {
      if (!actor) throw new Error("Not connected");
      return actor.addCode(code, rewardName, description, maxClaims);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["availableCodes"] });
    },
  });
}

export function useDeactivateCode() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Not connected");
      return actor.deactivateCode(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["availableCodes"] });
    },
  });
}
