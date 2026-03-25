import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
  __kind__: "Some";
  value: T;
}
export interface None {
  __kind__: "None";
}
export type Option<T> = Some<T> | None;

export interface Lead {
  id: bigint;
  name: string;
  company: string;
  title: string;
  email: string;
  industry: string;
  companySize: string;
  location: string;
  intentScore: bigint;
  enrichmentStatus: string;
  createdAt: bigint;
}

export interface Campaign {
  id: bigint;
  name: string;
  channel: string;
  status: string;
  leadsCount: bigint;
  openRate: bigint;
  replyRate: bigint;
}

export interface ICPProfile {
  id: bigint;
  name: string;
  industries: string[];
  companySizes: string[];
  locations: string[];
}

export interface AIQuery {
  id: bigint;
  queryText: string;
  response: string;
  createdAt: bigint;
}

export interface backendInterface {
  _initializeAccessControlWithSecret(secret: string): Promise<void>;
  getLeads(): Promise<Lead[]>;
  addLead(name: string, company: string, title: string, email: string, industry: string, companySize: string, location: string): Promise<Lead>;
  enrichLead(id: bigint): Promise<Option<Lead>>;
  getCampaigns(): Promise<Campaign[]>;
  addCampaign(name: string, channel: string): Promise<Campaign>;
  getICPProfiles(): Promise<ICPProfile[]>;
  addICPProfile(name: string, industries: string[], companySizes: string[], locations: string[]): Promise<ICPProfile>;
  getAIQueries(): Promise<AIQuery[]>;
  addAIQuery(queryText: string, response: string): Promise<AIQuery>;
  getPlan(): Promise<{ plan: string; credits: bigint }>;
  setPlan(plan: string): Promise<void>;
}
