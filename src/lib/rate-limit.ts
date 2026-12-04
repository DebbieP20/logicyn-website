import "server-only";
import { createHash } from "node:crypto";
import { headers } from "next/headers";
import { rateLimitsOff } from "@/lib/test-switches";

// A simple limit per visitor, kept in memory (technical plan, decision 7). Each server
// instance counts on its own, so it's a speed bump for spam, not a hard wall; the hidden
// field and the minimum fill time stop most bots first.

const hits = new Map<string, number[]>();

/** A one-way code from the visitor's address: enough to count, without keeping the address. */
export async function visitorKey(): Promise<string> {
  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  return createHash("sha256").update(`${process.env.IP_HASH_SALT ?? "logicyn"}:${ip}`).digest("hex").slice(0, 32);
}

/** True when this visitor has already used up `max` tries in the last `windowMs`. Records the try. */
export function isRateLimited(key: string, max: number, windowMs: number, now = Date.now()): boolean {
  if (rateLimitsOff()) return false;
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  const limited = recent.length >= max;
  if (!limited) recent.push(now);
  hits.set(key, recent);
  // Keep memory small: forget visitors with nothing recent.
  if (hits.size > 5000) for (const [k, v] of hits) if (!v.some((t) => now - t < windowMs)) hits.delete(k);
  return limited;
}
