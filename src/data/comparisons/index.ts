import { CompetitorComparison } from "./types";
import { intercomComparison } from "./intercom";
import { zendeskComparison } from "./zendesk";
import { freshdeskComparison } from "./freshdesk";
import { tidioComparison } from "./tidio";
import { chatbaseComparison } from "./chatbase";
import { crispComparison } from "./crisp";
import { gorgiasComparison } from "./gorgias";

export * from "./types";
export { intercomComparison } from "./intercom";
export { zendeskComparison } from "./zendesk";
export { freshdeskComparison } from "./freshdesk";
export { tidioComparison } from "./tidio";
export { chatbaseComparison } from "./chatbase";
export { crispComparison } from "./crisp";
export { gorgiasComparison } from "./gorgias";

export const allComparisons: CompetitorComparison[] = [
  intercomComparison,
  zendeskComparison,
  freshdeskComparison,
  tidioComparison,
  chatbaseComparison,
  crispComparison,
  gorgiasComparison,
];

export function getComparisonBySlug(slug: string): CompetitorComparison | undefined {
  return allComparisons.find(
    (c) => c.slug === slug || c.id === slug || `yedii-vs-${c.id}` === slug
  );
}

export function getAllComparisons(): CompetitorComparison[] {
  return allComparisons;
}

