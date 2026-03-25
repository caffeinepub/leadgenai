/* eslint-disable */

// @ts-nocheck

import type { ActorMethod } from '@icp-sdk/core/agent';
import type { IDL } from '@icp-sdk/core/candid';
import type { Principal } from '@icp-sdk/core/principal';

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

export interface PlanData {
  plan: string;
  credits: bigint;
}

export interface ShoppingItem {
  currency: string;
  productName: string;
  productDescription: string;
  priceInCents: bigint;
  quantity: bigint;
}

export type UserRole = { admin: null } | { user: null } | { anonymous: null };

export interface _SERVICE {
  _initializeAccessControlWithSecret: ActorMethod<[string], void>;
  getCallerUserRole: ActorMethod<[], UserRole>;
  isCallerAdmin: ActorMethod<[], boolean>;
  getLeads: ActorMethod<[], Lead[]>;
  addLead: ActorMethod<[string, string, string, string, string, string, string], Lead>;
  enrichLead: ActorMethod<[bigint], [] | [Lead]>;
  getCampaigns: ActorMethod<[], Campaign[]>;
  addCampaign: ActorMethod<[string, string], Campaign>;
  getICPProfiles: ActorMethod<[], ICPProfile[]>;
  addICPProfile: ActorMethod<[string, string[], string[], string[]], ICPProfile>;
  getAIQueries: ActorMethod<[], AIQuery[]>;
  addAIQuery: ActorMethod<[string, string], AIQuery>;
  getPlan: ActorMethod<[], PlanData>;
  setPlan: ActorMethod<[string], void>;
  createCheckoutSession: ActorMethod<[ShoppingItem[], string, string], string>;
}

export declare const idlService: IDL.ServiceClass;
export declare const idlInitArgs: IDL.Type[];
export declare const idlFactory: IDL.InterfaceFactory;
export declare const init: (args: { IDL: typeof IDL }) => IDL.Type[];
