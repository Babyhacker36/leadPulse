import { Lead } from "@/app/types";

export interface Gap {
  label: string;
  pitch: string;
}

const WEBSITE_GAPS: Partial<Record<Lead["websiteStatus"], Gap>> = {
  Missing: { label: "No website", pitch: "I couldn't find a website for you, so new customers may be calling someone else." },
  Broken: { label: "Broken website", pitch: "Your website isn't loading right now, so visitors are leaving before they see you." },
  Outdated: { label: "Outdated website", pitch: "Your website looks dated on phones, which is where most people will find you." },
};

const SOCIAL_GAPS: Partial<Record<Lead["socialStatus"], Gap>> = {
  Missing: { label: "No social media", pitch: "You don't have a social page yet, and people check those before they call." },
  Inactive: { label: "Inactive social media", pitch: "Your social pages haven't been updated in a while, so it's hard to tell you're open." },
};

const AI_GAP: Gap = {
  label: "No AI assistant",
  pitch: "Calls after hours go unanswered. An AI assistant could book those customers for you.",
};

export function findGaps(lead: Lead): Gap[] {
  return [
    WEBSITE_GAPS[lead.websiteStatus],
    lead.hasAiAgent ? undefined : AI_GAP,
    SOCIAL_GAPS[lead.socialStatus],
  ].filter((gap) => gap !== undefined);
}

export function draftMessage(lead: Lead): string {
  const gaps = findGaps(lead);
  if (gaps.length === 0) return `Hi ${lead.business}, your online presence looks great. Keep it up!`;
  return `Hi ${lead.business},\n\n${gaps.map((gap) => gap.pitch).join("\n\n")}\n\nWant me to put together a free sample page so you can see what I'd do?`;
}
