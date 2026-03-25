/* eslint-disable */

// @ts-nocheck

import { IDL } from '@icp-sdk/core/candid';

const Lead = IDL.Record({
  id: IDL.Nat,
  name: IDL.Text,
  company: IDL.Text,
  title: IDL.Text,
  email: IDL.Text,
  industry: IDL.Text,
  companySize: IDL.Text,
  location: IDL.Text,
  intentScore: IDL.Nat,
  enrichmentStatus: IDL.Text,
  createdAt: IDL.Int,
});

const Campaign = IDL.Record({
  id: IDL.Nat,
  name: IDL.Text,
  channel: IDL.Text,
  status: IDL.Text,
  leadsCount: IDL.Nat,
  openRate: IDL.Nat,
  replyRate: IDL.Nat,
});

const ICPProfile = IDL.Record({
  id: IDL.Nat,
  name: IDL.Text,
  industries: IDL.Vec(IDL.Text),
  companySizes: IDL.Vec(IDL.Text),
  locations: IDL.Vec(IDL.Text),
});

const AIQuery = IDL.Record({
  id: IDL.Nat,
  queryText: IDL.Text,
  response: IDL.Text,
  createdAt: IDL.Int,
});

const PlanData = IDL.Record({
  plan: IDL.Text,
  credits: IDL.Nat,
});

const ShoppingItem = IDL.Record({
  currency: IDL.Text,
  productName: IDL.Text,
  productDescription: IDL.Text,
  priceInCents: IDL.Nat,
  quantity: IDL.Nat,
});

const UserRole = IDL.Variant({
  admin: IDL.Null,
  user: IDL.Null,
  anonymous: IDL.Null,
});

export const idlService = IDL.Service({
  // Authorization
  _initializeAccessControlWithSecret: IDL.Func([IDL.Text], [], []),
  getCallerUserRole: IDL.Func([], [UserRole], ['query']),
  isCallerAdmin: IDL.Func([], [IDL.Bool], ['query']),
  // Leads
  getLeads: IDL.Func([], [IDL.Vec(Lead)], ['query']),
  addLead: IDL.Func([IDL.Text, IDL.Text, IDL.Text, IDL.Text, IDL.Text, IDL.Text, IDL.Text], [Lead], []),
  enrichLead: IDL.Func([IDL.Nat], [IDL.Opt(Lead)], []),
  // Campaigns
  getCampaigns: IDL.Func([], [IDL.Vec(Campaign)], ['query']),
  addCampaign: IDL.Func([IDL.Text, IDL.Text], [Campaign], []),
  // ICP Profiles
  getICPProfiles: IDL.Func([], [IDL.Vec(ICPProfile)], ['query']),
  addICPProfile: IDL.Func([IDL.Text, IDL.Vec(IDL.Text), IDL.Vec(IDL.Text), IDL.Vec(IDL.Text)], [ICPProfile], []),
  // AI Queries
  getAIQueries: IDL.Func([], [IDL.Vec(AIQuery)], ['query']),
  addAIQuery: IDL.Func([IDL.Text, IDL.Text], [AIQuery], []),
  // Plan / Billing
  getPlan: IDL.Func([], [PlanData], ['query']),
  setPlan: IDL.Func([IDL.Text], [], []),
  // Stripe
  createCheckoutSession: IDL.Func([IDL.Vec(ShoppingItem), IDL.Text, IDL.Text], [IDL.Text], []),
});

export const idlInitArgs = [];

export const idlFactory = ({ IDL }) => {
  const Lead = IDL.Record({
    id: IDL.Nat,
    name: IDL.Text,
    company: IDL.Text,
    title: IDL.Text,
    email: IDL.Text,
    industry: IDL.Text,
    companySize: IDL.Text,
    location: IDL.Text,
    intentScore: IDL.Nat,
    enrichmentStatus: IDL.Text,
    createdAt: IDL.Int,
  });
  const Campaign = IDL.Record({
    id: IDL.Nat,
    name: IDL.Text,
    channel: IDL.Text,
    status: IDL.Text,
    leadsCount: IDL.Nat,
    openRate: IDL.Nat,
    replyRate: IDL.Nat,
  });
  const ICPProfile = IDL.Record({
    id: IDL.Nat,
    name: IDL.Text,
    industries: IDL.Vec(IDL.Text),
    companySizes: IDL.Vec(IDL.Text),
    locations: IDL.Vec(IDL.Text),
  });
  const AIQuery = IDL.Record({
    id: IDL.Nat,
    queryText: IDL.Text,
    response: IDL.Text,
    createdAt: IDL.Int,
  });
  const PlanData = IDL.Record({
    plan: IDL.Text,
    credits: IDL.Nat,
  });
  const ShoppingItem = IDL.Record({
    currency: IDL.Text,
    productName: IDL.Text,
    productDescription: IDL.Text,
    priceInCents: IDL.Nat,
    quantity: IDL.Nat,
  });
  const UserRole = IDL.Variant({
    admin: IDL.Null,
    user: IDL.Null,
    anonymous: IDL.Null,
  });
  return IDL.Service({
    _initializeAccessControlWithSecret: IDL.Func([IDL.Text], [], []),
    getCallerUserRole: IDL.Func([], [UserRole], ['query']),
    isCallerAdmin: IDL.Func([], [IDL.Bool], ['query']),
    getLeads: IDL.Func([], [IDL.Vec(Lead)], ['query']),
    addLead: IDL.Func([IDL.Text, IDL.Text, IDL.Text, IDL.Text, IDL.Text, IDL.Text, IDL.Text], [Lead], []),
    enrichLead: IDL.Func([IDL.Nat], [IDL.Opt(Lead)], []),
    getCampaigns: IDL.Func([], [IDL.Vec(Campaign)], ['query']),
    addCampaign: IDL.Func([IDL.Text, IDL.Text], [Campaign], []),
    getICPProfiles: IDL.Func([], [IDL.Vec(ICPProfile)], ['query']),
    addICPProfile: IDL.Func([IDL.Text, IDL.Vec(IDL.Text), IDL.Vec(IDL.Text), IDL.Vec(IDL.Text)], [ICPProfile], []),
    getAIQueries: IDL.Func([], [IDL.Vec(AIQuery)], ['query']),
    addAIQuery: IDL.Func([IDL.Text, IDL.Text], [AIQuery], []),
    getPlan: IDL.Func([], [PlanData], ['query']),
    setPlan: IDL.Func([IDL.Text], [], []),
    createCheckoutSession: IDL.Func([IDL.Vec(ShoppingItem), IDL.Text, IDL.Text], [IDL.Text], []),
  });
};

export const init = ({ IDL }) => { return []; };
