export type WebsiteStatus = "Missing" | "Outdated" | "Broken" | "Good";
export type SocialStatus = "Missing" | "Inactive" | "Active";
export type Tier = "HOT" | "WARM" | "COLD";
export type LeadStatus = "New" | "Queued" | "Contacted";

export interface Lead {
  id: string;
  business: string;
  phone: string;
  email: string;
  city: string;
  state: string;
  niche: string;
  domain: string | null;
  websiteStatus: WebsiteStatus;
  hasAiAgent: boolean;
  socialStatus: SocialStatus;
  score: number;
  tier: Tier;
}

export type Channel = "Email" | "DM";
export type QueueItemStatus = "Queued" | "Sending" | "Sent" | "Skipped";

export interface QueueItem {
  id: string;
  leadId: string;
  business: string;
  channel: Channel;
  status: QueueItemStatus;
}

export interface OutreachSettings {
  dailyLimits: Record<Channel, number>;
  secondsBetween: number;
}
