/* eslint-disable */

// @ts-nocheck

import { Actor, HttpAgent, type HttpAgentOptions, type ActorConfig, type Agent, type ActorSubclass } from "@icp-sdk/core/agent";
import type { Principal } from "@icp-sdk/core/principal";
import { idlFactory, type _SERVICE, type Lead, type Campaign, type ICPProfile, type AIQuery, type PlanData, type ShoppingItem } from "./declarations/backend.did";

export type { Lead, Campaign, ICPProfile, AIQuery, PlanData, ShoppingItem };

export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;

export class ExternalBlob {
    _blob?: Uint8Array<ArrayBuffer> | null;
    directURL: string;
    onProgress?: (percentage: number) => void = undefined;
    private constructor(directURL: string, blob: Uint8Array<ArrayBuffer> | null) {
        if (blob) { this._blob = blob; }
        this.directURL = directURL;
    }
    static fromURL(url: string): ExternalBlob {
        return new ExternalBlob(url, null);
    }
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob {
        const url = URL.createObjectURL(new Blob([new Uint8Array(blob)], { type: 'application/octet-stream' }));
        return new ExternalBlob(url, blob);
    }
    public async getBytes(): Promise<Uint8Array<ArrayBuffer>> {
        if (this._blob) return this._blob;
        const response = await fetch(this.directURL);
        const blob = await response.blob();
        this._blob = new Uint8Array(await blob.arrayBuffer());
        return this._blob;
    }
    public getDirectURL(): string { return this.directURL; }
    public withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob {
        this.onProgress = onProgress;
        return this;
    }
}

export interface backendInterface {
    _initializeAccessControlWithSecret(secret: string): Promise<void>;
    getLeads(): Promise<Lead[]>;
    addLead(name: string, company: string, title: string, email: string, industry: string, companySize: string, location: string): Promise<Lead>;
    enrichLead(id: bigint): Promise<[] | [Lead]>;
    getCampaigns(): Promise<Campaign[]>;
    addCampaign(name: string, channel: string): Promise<Campaign>;
    getICPProfiles(): Promise<ICPProfile[]>;
    addICPProfile(name: string, industries: string[], companySizes: string[], locations: string[]): Promise<ICPProfile>;
    getAIQueries(): Promise<AIQuery[]>;
    addAIQuery(queryText: string, response: string): Promise<AIQuery>;
    getPlan(): Promise<PlanData>;
    setPlan(plan: string): Promise<void>;
    createCheckoutSession(items: ShoppingItem[], successUrl: string, cancelUrl: string): Promise<string>;
}

export class Backend implements backendInterface {
    constructor(
        private actor: ActorSubclass<_SERVICE>,
        private _uploadFile: (file: ExternalBlob) => Promise<Uint8Array>,
        private _downloadFile: (file: Uint8Array) => Promise<ExternalBlob>,
        private processError?: (error: unknown) => never
    ) {}

    private async call<T>(fn: () => Promise<T>): Promise<T> {
        try {
            return await fn();
        } catch (e) {
            if (this.processError) return this.processError(e);
            throw e;
        }
    }

    async _initializeAccessControlWithSecret(_secret: string): Promise<void> {
        try { await (this.actor as any)._initializeAccessControlWithSecret(_secret); } catch {}
    }

    async getLeads(): Promise<Lead[]> {
        return this.call(() => this.actor.getLeads());
    }

    async addLead(name: string, company: string, title: string, email: string, industry: string, companySize: string, location: string): Promise<Lead> {
        return this.call(() => this.actor.addLead(name, company, title, email, industry, companySize, location));
    }

    async enrichLead(id: bigint): Promise<[] | [Lead]> {
        return this.call(() => this.actor.enrichLead(id));
    }

    async getCampaigns(): Promise<Campaign[]> {
        return this.call(() => this.actor.getCampaigns());
    }

    async addCampaign(name: string, channel: string): Promise<Campaign> {
        return this.call(() => this.actor.addCampaign(name, channel));
    }

    async getICPProfiles(): Promise<ICPProfile[]> {
        return this.call(() => this.actor.getICPProfiles());
    }

    async addICPProfile(name: string, industries: string[], companySizes: string[], locations: string[]): Promise<ICPProfile> {
        return this.call(() => this.actor.addICPProfile(name, industries, companySizes, locations));
    }

    async getAIQueries(): Promise<AIQuery[]> {
        return this.call(() => this.actor.getAIQueries());
    }

    async addAIQuery(queryText: string, response: string): Promise<AIQuery> {
        return this.call(() => this.actor.addAIQuery(queryText, response));
    }

    async getPlan(): Promise<PlanData> {
        return this.call(() => this.actor.getPlan());
    }

    async setPlan(plan: string): Promise<void> {
        return this.call(() => this.actor.setPlan(plan));
    }

    async createCheckoutSession(items: ShoppingItem[], successUrl: string, cancelUrl: string): Promise<string> {
        return this.call(() => this.actor.createCheckoutSession(items, successUrl, cancelUrl));
    }
}

export interface CreateActorOptions {
    agent?: Agent;
    agentOptions?: HttpAgentOptions;
    actorOptions?: ActorConfig;
    processError?: (error: unknown) => never;
}

export function createActor(
    canisterId: string,
    _uploadFile: (file: ExternalBlob) => Promise<Uint8Array>,
    _downloadFile: (file: Uint8Array) => Promise<ExternalBlob>,
    options: CreateActorOptions = {}
): Backend {
    const agent = options.agent || HttpAgent.createSync({ ...options.agentOptions });
    if (options.agent && options.agentOptions) {
        console.warn("Detected both agent and agentOptions passed to createActor. Ignoring agentOptions and proceeding with the provided agent.");
    }
    const actor = Actor.createActor<_SERVICE>(idlFactory, {
        agent,
        canisterId: canisterId,
        ...options.actorOptions
    });
    return new Backend(actor, _uploadFile, _downloadFile, options.processError);
}
