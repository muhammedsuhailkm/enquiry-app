// Shared constants (safe to import from client and server).
export const ROLES = ["ADMIN", "EMPLOYEE"] as const;
export type Role = (typeof ROLES)[number];

// Accepting a quote starts the project: "Mark as accepted" moves QUOTED -> IN_PROGRESS
// (there is no separate ACCEPTED status; old ACCEPTED rows were migrated to IN_PROGRESS).
export const ENQUIRY_STATUSES = [
  "RECEIVED",
  "QUOTED",
  "IN_PROGRESS",
  "ON_HOLD",
  "COMPLETED",
  "REJECTED",
  "CANCELLED",
] as const;
export type EnquiryStatus = (typeof ENQUIRY_STATUSES)[number];

/** Enquiry stage: not decided yet. */
export const OPEN_STATUSES: readonly EnquiryStatus[] = ["RECEIVED", "QUOTED"];
/** Quote accepted = won (the project is running, paused or done). */
export const WON_STATUSES: readonly EnquiryStatus[] = ["IN_PROGRESS", "ON_HOLD", "COMPLETED"];
/** Final states: no further status change; only an admin can reopen. */
export const CLOSED_STATUSES: readonly EnquiryStatus[] = ["COMPLETED", "REJECTED", "CANCELLED"];

export const STATUS_LABELS: Record<EnquiryStatus, string> = {
  RECEIVED: "Received (New)",
  QUOTED: "Quoted (Pending decision)",
  IN_PROGRESS: "In progress (Accepted)",
  ON_HOLD: "On hold",
  COMPLETED: "Completed",
  REJECTED: "Rejected (Lost)",
  CANCELLED: "Cancelled / No response",
};

/** Single source of truth for allowed status changes (QUOTED -> QUOTED = revised quote). */
export const TRANSITIONS: Record<EnquiryStatus, readonly EnquiryStatus[]> = {
  RECEIVED: ["QUOTED", "CANCELLED"],
  QUOTED: ["IN_PROGRESS", "REJECTED", "QUOTED", "CANCELLED"],
  IN_PROGRESS: ["ON_HOLD", "COMPLETED", "CANCELLED"],
  ON_HOLD: ["IN_PROGRESS", "CANCELLED"], // resume, or cancel
  COMPLETED: [],
  REJECTED: [],
  CANCELLED: [],
};

export const HISTORY_ACTIONS = ["CREATE", "CHANGE", "REVISE", "REOPEN"] as const;
export type HistoryAction = (typeof HISTORY_ACTIONS)[number];

export const LOOKUP_TYPES = ["work-types", "categories", "lead-sources"] as const;
export type LookupType = (typeof LOOKUP_TYPES)[number];

export function statusDisplay(status: string, revisionNo: number) {
  if (status === "QUOTED" && revisionNo > 0) return `Quoted (Rev ${revisionNo})`;
  return STATUS_LABELS[status as EnquiryStatus] ?? status;
}
