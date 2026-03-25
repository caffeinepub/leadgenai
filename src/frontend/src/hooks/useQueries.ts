import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  AIQuery,
  Campaign,
  ICPProfile,
  Lead,
  PlanData,
} from "../declarations/backend.did";
import { useActor } from "./useActor";

export function useGetLeads() {
  const { actor, isFetching } = useActor();
  return useQuery<Lead[]>({
    queryKey: ["leads"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLeads();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddLead() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      company: string;
      title: string;
      email: string;
      industry: string;
      companySize: string;
      location: string;
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addLead(
        data.name,
        data.company,
        data.title,
        data.email,
        data.industry,
        data.companySize,
        data.location,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["leads"] }),
  });
}

export function useEnrichLead() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error("Actor not available");
      return actor.enrichLead(id);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["leads"] }),
  });
}

export function useGetCampaigns() {
  const { actor, isFetching } = useActor();
  return useQuery<Campaign[]>({
    queryKey: ["campaigns"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCampaigns();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddCampaign() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: { name: string; channel: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addCampaign(data.name, data.channel);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["campaigns"] }),
  });
}

export function useGetICPProfiles() {
  const { actor, isFetching } = useActor();
  return useQuery<ICPProfile[]>({
    queryKey: ["icpProfiles"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getICPProfiles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddICPProfile() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      industries: string[];
      companySizes: string[];
      locations: string[];
    }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addICPProfile(
        data.name,
        data.industries,
        data.companySizes,
        data.locations,
      );
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["icpProfiles"] }),
  });
}

export function useGetAIQueries() {
  const { actor, isFetching } = useActor();
  return useQuery<AIQuery[]>({
    queryKey: ["aiQueries"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAIQueries();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddAIQuery() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (data: { queryText: string; response: string }) => {
      if (!actor) throw new Error("Actor not available");
      return actor.addAIQuery(data.queryText, data.response);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["aiQueries"] }),
  });
}

export function useGetPlan() {
  const { actor, isFetching } = useActor();
  return useQuery<PlanData>({
    queryKey: ["plan"],
    queryFn: async () => {
      if (!actor) return { plan: "Starter", credits: BigInt(500) };
      return actor.getPlan();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetPlan() {
  const { actor } = useActor();
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (plan: string) => {
      if (!actor) throw new Error("Actor not available");
      return actor.setPlan(plan);
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["plan"] }),
  });
}
