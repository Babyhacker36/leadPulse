import { expect, test } from "vitest";
import { toCsv } from "@/app/lib/csv";
import { draftMessage, findGaps } from "@/app/lib/gapDetector";
import { generateLeads, parseLocation } from "@/app/lib/leadGenerator";
import { leadStatus, nextStep } from "@/app/lib/outreach";
import { Lead, QueueItem } from "@/app/types";

const settings = { dailyLimits: { Email: 1, DM: 30 }, secondsBetween: 3 };
const item = (id: string, status: QueueItem["status"]): QueueItem => ({ id, leadId: id, business: id, channel: "Email", status });

test("a location needs a city and a real state", () => {
  expect(parseLocation("fort myers, fl")).toEqual({ city: "Fort Myers", state: "FL" });
  expect(parseLocation("Austin")).toBeNull();
  expect(parseLocation("Austin, ZZ")).toBeNull();
});

test("sample leads never use a real phone number or domain", () => {
  for (const lead of generateLeads("Roofers", "Orlando", "FL", 50)) {
    expect(lead.phone).toMatch(/^\(305\) 555-01\d\d$/);
    expect(lead.email).toMatch(/\.example$/);
  }
});

test("the same search gives the same leads, and other searches get their own ids", () => {
  const austin = generateLeads("Dentists", "Austin", "TX");
  expect(generateLeads("Dentists", "Austin", "TX")).toEqual(austin);
  expect(generateLeads("Dentists", "Dallas", "TX")[0].id).not.toBe(austin[0].id);
});

test("the draft message mentions every gap", () => {
  const lead = { business: "Test", websiteStatus: "Missing", hasAiAgent: false, socialStatus: "Active" } as Lead;
  expect(findGaps(lead).map((gap) => gap.label)).toEqual(["No website", "No AI assistant"]);
  for (const gap of findGaps(lead)) expect(draftMessage(lead)).toContain(gap.pitch);
});

test("outreach finishes the current message, then stops at the daily limit", () => {
  expect(nextStep([item("a", "Sending"), item("b", "Queued")], settings)).toMatchObject({ type: "finish", item: { id: "a" } });
  expect(nextStep([item("a", "Queued")], settings).type).toBe("send");
  expect(nextStep([item("a", "Sent"), item("b", "Queued")], settings)).toMatchObject({ type: "skip", item: { id: "b" } });
  expect(nextStep([item("a", "Sent")], settings).type).toBe("idle");
});

test("a lead becomes Contacted after a message is sent", () => {
  expect(leadStatus([], "a")).toBe("New");
  expect(leadStatus([item("a", "Queued")], "a")).toBe("Queued");
  expect(leadStatus([item("a", "Sent")], "a")).toBe("Contacted");
});

test("the CSV can't run formulas in Excel", () => {
  const [lead] = generateLeads("Dentists", "Austin", "TX");
  expect(toCsv([{ ...lead, business: '=1+1 "x"' }], [])).toContain(`"'=1+1 ""x"""`);
});
